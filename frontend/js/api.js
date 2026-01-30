// Автоматическое определение API базового URL
// Использует текущий домен (работает и локально, и на Railway)
const API_BASE = window.location.origin;

// Получить токен из localStorage
function getAuthToken() {
    return localStorage.getItem("token");
}

// Создать заголовки с авторизацией
function getAuthHeaders(additionalHeaders = {}) {
    const token = getAuthToken();
    const headers = {
        ...additionalHeaders
    };
    
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }
    
    return headers;
}

// Обёртка для обработки ошибок fetch
async function safeFetch(url, options = {}) {
    try {
        // Добавляем токен в заголовки, если он есть
        const token = getAuthToken();
        if (token && !options.headers) {
            options.headers = {};
        }
        if (token && options.headers) {
            if (!options.headers["Authorization"]) {
                options.headers["Authorization"] = `Bearer ${token}`;
            }
        }
        
        const response = await fetch(url, options);
        
        // Если 401, удаляем токен и перенаправляем на логин
        if (response.status === 401) {
            localStorage.removeItem("token");
            if (window.location.pathname !== "/login.html" && window.location.pathname !== "/") {
                window.location.href = "/login.html";
            }
            throw new Error("Требуется авторизация. Пожалуйста, войдите снова.");
        }
        
        if (!response.ok) {
            let errorData;
            try {
                errorData = await response.json();
            } catch {
                const text = await response.text().catch(() => "");
                errorData = { detail: text || `HTTP ${response.status}: ${response.statusText}` };
            }
            throw new Error(errorData.detail || `Ошибка: ${response.status} ${response.statusText}`);
        }
        
        return response;
    } catch (error) {
        // Обработка сетевых ошибок (CORS, нет подключения и т.д.)
        if (error instanceof TypeError) {
            const errorMsg = error.message.toLowerCase();
            if (errorMsg.includes('fetch') || errorMsg.includes('network') || errorMsg.includes('failed')) {
                const serverUrl = API_BASE;
                throw new Error(`Ошибка подключения к серверу. Убедитесь, что сервер запущен на ${serverUrl}\n\nПроверьте:\n1. Запущен ли сервер (uvicorn app.main:app --reload)\n2. Правильный ли порт (8000)\n3. Нет ли блокировки файрволом`);
            }
        }
        throw error;
    }
}

async function apiCheckDuplicate(filename) {
    const response = await safeFetch(`${API_BASE}/upload/check-duplicate?filename=${encodeURIComponent(filename)}`);
    return await response.json();
}

async function apiUploadAudio(file, model, language = 'auto', speakerRecognition = false) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("model", model);
    formData.append("language", language);
    formData.append("speaker_recognition", speakerRecognition ? "true" : "false");

    const token = getAuthToken();
    const headers = {};
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await safeFetch(`${API_BASE}/upload`, {
        method: "POST",
        headers: headers,
        body: formData
    });

    return await response.json();
}

async function apiGetTranscript(fileId) {
    const response = await safeFetch(`${API_BASE}/transcript/${fileId}`);
    return await response.json();
}

async function apiUpdateTranscript(fileId, transcript) {
    const response = await safeFetch(`${API_BASE}/transcript/${fileId}`, {
        method: "PUT",
        headers: getAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ transcript })
    });
    if (!response.ok) {
        throw new Error(`Failed to update transcript: ${response.statusText}`);
    }
    return await response.json();
}

async function apiListTranscripts() {
    const response = await safeFetch(`${API_BASE}/transcripts/list`);
    return await response.json();
}

async function apiGetStatus(fileId) {
    const response = await safeFetch(`${API_BASE}/status/${fileId}`);
    return await response.json();
}

async function apiRetryTranscript(fileId) {
    const response = await safeFetch(`${API_BASE}/retry/${fileId}`, {
        method: "POST",
        headers: getAuthHeaders()
    });
    return await response.json();
}

async function apiRenameTranscript(fileId, newName) {
    const response = await safeFetch(`${API_BASE}/transcripts/rename/${fileId}`, {
        method: "POST",
        headers: getAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ new_name: newName })
    });
    return await response.json();
}

async function apiDeleteTranscript(fileId) {
    const response = await safeFetch(`${API_BASE}/transcripts/delete/${fileId}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    });
    return await response.json();
}

// === Folders API ===

async function apiListFolders() {
    const response = await safeFetch(`${API_BASE}/folders/list`);
    return await response.json();
}

async function apiCreateFolder(name) {
    const response = await safeFetch(`${API_BASE}/folders/create`, {
        method: "POST",
        headers: getAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ name })
    });
    return await response.json();
}

async function apiRenameFolder(folderId, name) {
    const response = await safeFetch(`${API_BASE}/folders/rename/${folderId}`, {
        method: "POST",
        headers: getAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ name })
    });
    return await response.json();
}

async function apiDeleteFolder(folderId) {
    const response = await safeFetch(`${API_BASE}/folders/delete/${folderId}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    });
    return await response.json();
}

async function apiMoveToFolder(fileId, folderId) {
    const response = await safeFetch(`${API_BASE}/transcripts/move/${fileId}`, {
        method: "POST",
        headers: getAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ folder_id: folderId })
    });
    return await response.json();
}

async function apiListTranscriptsFiltered(folderId = null, recent = false) {
    let url = `${API_BASE}/transcripts/list`;
    const params = new URLSearchParams();
    
    if (recent) {
        params.append('recent', 'true');
    } else if (folderId !== null) {
        params.append('folder_id', folderId);
    }
    
    if (params.toString()) {
        url += '?' + params.toString();
    }
    
    const response = await safeFetch(url);
    return await response.json();
}

// === Export API ===

function getExportUrl(fileId, format) {
    return `${API_BASE}/export/${format}/${fileId}`;
}

async function apiExportTranscript(fileId, format) {
    const url = getExportUrl(fileId, format);
    
    const response = await safeFetch(url);
    
    // Get filename from Content-Disposition header or use default
    const contentDisposition = response.headers.get('Content-Disposition');
    let filename = `transcript.${format}`;
    
    if (contentDisposition) {
        // Try to extract filename from header
        const filenameMatch = contentDisposition.match(/filename\*=UTF-8''([^;]+)/);
        if (filenameMatch) {
            filename = decodeURIComponent(filenameMatch[1]);
        } else {
            const simpleMatch = contentDisposition.match(/filename="([^"]+)"/);
            if (simpleMatch) {
                filename = simpleMatch[1];
            }
        }
    }
    
    // Create blob and download
    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
    
    return true;
}

// === AI API ===

async function apiGenerateSummary(fileId, maxLength = 150, minLength = 30) {
    const response = await safeFetch(`${API_BASE}/ai/summary/${fileId}`, {
        method: "POST",
        headers: getAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ max_length: maxLength, min_length: minLength })
    });
    return await response.json();
}

async function apiExtractKeywords(fileId, numKeywords = 10) {
    const response = await safeFetch(`${API_BASE}/ai/keywords/${fileId}`, {
        method: "POST",
        headers: getAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ num_keywords: numKeywords })
    });
    return await response.json();
}

async function apiAnalyzeSentiment(fileId) {
    const response = await safeFetch(`${API_BASE}/ai/sentiment/${fileId}`, {
        method: "POST",
        headers: getAuthHeaders()
    });
    return await response.json();
}

async function apiClassifyTranscript(fileId, categories = null) {
    const body = categories ? { categories } : {};
    const response = await safeFetch(`${API_BASE}/ai/classify/${fileId}`, {
        method: "POST",
        headers: getAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(body)
    });
    return await response.json();
}

async function apiTranslateTranscript(fileId, targetLanguage, sourceLanguage = null) {
    const body = { target_language: targetLanguage };
    if (sourceLanguage) {
        body.source_language = sourceLanguage;
    }
    const response = await safeFetch(`${API_BASE}/ai/translate/${fileId}`, {
        method: "POST",
        headers: getAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(body)
    });
    return await response.json();
}

async function apiAnalyzeAll(fileId) {
    const response = await safeFetch(`${API_BASE}/ai/analyze-all/${fileId}`, {
        method: "POST",
        headers: getAuthHeaders()
    });
    return await response.json();
}

async function apiGetAIData(fileId) {
    const response = await safeFetch(`${API_BASE}/ai/data/${fileId}`);
    return await response.json();
}

async function apiGetSupportedLanguages() {
    const response = await safeFetch(`${API_BASE}/ai/languages`);
    return await response.json();
}

// === Audio Player API ===

window.getAudioUrl = function(fileId) {
    return `${API_BASE}/audio/${fileId}`;
};

/** Fetch audio as Blob with auth (for <audio> via object URL). Use this when loading protected /audio/ */
async function apiFetchAudioAsBlob(fileId) {
    const response = await safeFetch(`${API_BASE}/audio/${fileId}`);
    const contentType = (response.headers.get('Content-Type') || '').toLowerCase();
    if (!contentType.startsWith('audio/')) {
        throw new Error('Сервер вернул не аудио (Content-Type: ' + (contentType || 'не указан') + '). Возможна ошибка API или прокси.');
    }
    const blob = await response.blob();
    if (blob.size < 100) {
        throw new Error('Ответ слишком мал (' + blob.size + ' байт), возможно это страница ошибки вместо аудио.');
    }
    return blob;
}

// === Conversation API ===

async function apiStartConversation(language, level, topic = null) {
    const response = await safeFetch(`${API_BASE}/conversation/start`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, level, topic })
    });
    return await response.json();
}

async function apiSendMessage(conversationId, text, audioUrl = null) {
    const response = await safeFetch(`${API_BASE}/conversation/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversation_id: conversationId, text, audio_url: audioUrl })
    });
    return await response.json();
}

async function apiGetConversationHistory(conversationId) {
    const response = await safeFetch(`${API_BASE}/conversation/history/${conversationId}`);
    return await response.json();
}

async function apiListConversations(limit = 20, offset = 0) {
    const response = await safeFetch(`${API_BASE}/conversation/list?limit=${limit}&offset=${offset}`);
    return await response.json();
}

async function apiGetConversationStats(conversationId) {
    const response = await safeFetch(`${API_BASE}/conversation/stats/${conversationId}`);
    return await response.json();
}

async function apiGetConversationTopics(language) {
    const response = await safeFetch(`${API_BASE}/conversation/topics/${language}`);
    return await response.json();
}

async function apiDeleteConversation(conversationId) {
    const response = await safeFetch(`${API_BASE}/conversation/${conversationId}`, {
        method: "DELETE"
    });
    return await response.json();
}
