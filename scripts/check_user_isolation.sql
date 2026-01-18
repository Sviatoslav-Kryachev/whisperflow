-- Проверка изоляции данных по пользователям
-- Этот скрипт помогает найти проблемы с изоляцией данных

-- 1. Проверить транскрипции без user_id
SELECT COUNT(*) as transcripts_without_user_id 
FROM transcripts 
WHERE user_id IS NULL;

-- 2. Проверить транскрипции с user_id
SELECT user_id, COUNT(*) as count 
FROM transcripts 
WHERE user_id IS NOT NULL
GROUP BY user_id
ORDER BY user_id;

-- 3. Показать все пользователи
SELECT id, email, created_at 
FROM users 
ORDER BY id;

-- 4. Показать пример транскрипций без user_id (первые 5)
SELECT id, file_id, filename, user_id, created_at 
FROM transcripts 
WHERE user_id IS NULL 
LIMIT 5;

-- 5. Показать транскрипции с user_id (пример)
SELECT id, file_id, filename, user_id, created_at 
FROM transcripts 
WHERE user_id IS NOT NULL 
ORDER BY created_at DESC 
LIMIT 10;
