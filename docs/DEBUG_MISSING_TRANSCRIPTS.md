# Debug: Почему не отображаются транскрипции после привязки к пользователю

## Проблема
Транскрипции привязаны к пользователю в базе данных (`user_id = 1`), но не отображаются в интерфейсе.

## Диагностика на VPS

### 1. Проверить, что транскрипции действительно привязаны

```bash
cd /opt/whisperflow

# Проверить транскрипции пользователя с id=1
sudo -u postgres psql -d whisperflow_db -c "SELECT id, file_id, filename, user_id FROM transcripts WHERE user_id = 1 LIMIT 10;"

# Проверить количество транскрипций пользователя с id=1
sudo -u postgres psql -d whisperflow_db -c "SELECT COUNT(*) FROM transcripts WHERE user_id = 1;"

# Проверить все user_id в транскрипциях
sudo -u postgres psql -d whisperflow_db -c "SELECT DISTINCT user_id, COUNT(*) FROM transcripts GROUP BY user_id;"
```

### 2. Проверить, какой user_id у текущего пользователя

```bash
# Проверить пользователя same92121@gmail.com
sudo -u postgres psql -d whisperflow_db -c "SELECT id, email FROM users WHERE email = 'same92121@gmail.com';"
```

### 3. Проверить логи приложения при запросе транскрипций

```bash
# Смотреть логи в реальном времени
docker compose logs app -f

# Или посмотреть последние логи
docker compose logs app --tail=100 | grep -i transcript
```

### 4. Проверить токен в браузере

1. Откройте DevTools (F12)
2. Перейдите в Console
3. Выполните: `localStorage.getItem('token')`
4. Скопируйте токен

5. На VPS проверьте, какой user_id в токене:
```bash
# Замените TOKEN на токен из localStorage
python3 -c "
import jwt
token = 'YOUR_TOKEN_HERE'
secret = 'CHANGE_ME'  # Или из .env
try:
    payload = jwt.decode(token, secret, algorithms=['HS256'])
    print('User ID:', payload.get('user_id'))
    print('Email:', payload.get('sub'))
except Exception as e:
    print('Error:', e)
"
```

### 5. Проверить, что API возвращает транскрипции

```bash
# Получить токен пользователя
TOKEN=$(echo "ваш_токен_здесь")

# Запросить транскрипции через API
curl -H "Authorization: Bearer $TOKEN" http://localhost:8000/transcripts/list | jq

# Или проверить логи приложения во время запроса
```

## Возможные причины

1. **Несоответствие user_id**: Транскрипции привязаны к `user_id = 1`, но токен содержит другой `user_id`
   - **Решение**: Проверить, что токен содержит правильный `user_id`

2. **Проблема с токеном**: Токен не передается или неверный
   - **Решение**: Проверить, что токен отправляется в заголовке `Authorization: Bearer <token>`

3. **Кеширование на фронтенде**: Старые данные в localStorage или кеше браузера
   - **Решение**: Очистить localStorage: `localStorage.clear()` и перезагрузить страницу

4. **Ошибка в запросе**: API возвращает ошибку вместо данных
   - **Решение**: Проверить логи приложения и Network в DevTools

5. **Тип данных user_id**: В базе `user_id` может быть строкой, а не числом
   - **Решение**: Проверить тип колонки `user_id` в таблице `transcripts`

## Проверка типа данных

```bash
# Проверить тип колонки user_id
sudo -u postgres psql -d whisperflow_db -c "\d transcripts" | grep user_id
```

## Временное решение для отладки

Добавьте логирование в `backend/app/routes/transcripts.py`:

```python
@router.get("/list")
async def list_transcripts(...):
    db = SessionLocal()
    try:
        # ЛОГИРОВАНИЕ ДЛЯ ОТЛАДКИ
        logger.info(f"Current user ID: {current_user.id}, Email: {current_user.email}")
        
        query = db.query(Transcript).filter(Transcript.user_id == current_user.id)
        
        # ЛОГИРОВАНИЕ КОЛИЧЕСТВА
        count = query.count()
        logger.info(f"Found {count} transcripts for user {current_user.id}")
        
        transcripts_db = query.order_by(Transcript.created_at.desc()).all()
        logger.info(f"Returning {len(transcripts_db)} transcripts")
        
        # ... остальной код
```

Проверьте логи после этого:
```bash
docker compose logs app --tail=50 | grep -E "user ID|Found|Returning"
```
