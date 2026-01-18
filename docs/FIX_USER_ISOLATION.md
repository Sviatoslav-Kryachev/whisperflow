# Исправление изоляции данных пользователей

## Проблема
В базе данных есть транскрипции с `user_id = NULL`, созданные до внедрения аутентификации. Эти транскрипции могут отображаться всем пользователям или вызывать проблемы с фильтрацией.

## Решение

### 1. Проверить состояние базы данных

```bash
cd /opt/whisperflow

# Проверить транскрипции без user_id
sudo -u postgres psql -d whisperflow_db -c "SELECT COUNT(*) FROM transcripts WHERE user_id IS NULL;"

# Проверить транскрипции с user_id
sudo -u postgres psql -d whisperflow_db -c "SELECT user_id, COUNT(*) FROM transcripts WHERE user_id IS NOT NULL GROUP BY user_id;"

# Показать всех пользователей
sudo -u postgres psql -d whisperflow_db -c "SELECT id, email FROM users ORDER BY id;"
```

### 2. Удалить все транскрипции и папки без user_id

**⚠️ ВНИМАНИЕ: Это удалит все данные без привязки к пользователю!**

```bash
# Удалить все транскрипции без user_id
sudo -u postgres psql -d whisperflow_db -c "DELETE FROM transcripts WHERE user_id IS NULL;"

# Удалить все папки без user_id
sudo -u postgres psql -d whisperflow_db -c "DELETE FROM folders WHERE user_id IS NULL;"

# Проверить результат
sudo -u postgres psql -d whisperflow_db -c "SELECT COUNT(*) FROM transcripts WHERE user_id IS NULL;"
# Должно вернуть 0
```

### 3. Перезапустить приложение

```bash
cd /opt/whisperflow
docker compose restart app
```

### 4. Проверить работу

1. Зайдите в режиме инкогнито
2. Зарегистрируйтесь как новый пользователь
3. Убедитесь, что видите пустой список транскрипций
4. Загрузите новый файл
5. Убедитесь, что только ваш файл отображается

## Альтернатива: Привязать данные к первому пользователю

Если транскрипции с `NULL` - это ваши старые данные и вы хотите их сохранить:

```bash
# Привязать все транскрипции к первому пользователю
sudo -u postgres psql -d whisperflow_db -c "UPDATE transcripts SET user_id = (SELECT id FROM users ORDER BY id LIMIT 1) WHERE user_id IS NULL;"

# Привязать все папки к первому пользователю
sudo -u postgres psql -d whisperflow_db -c "UPDATE folders SET user_id = (SELECT id FROM users ORDER BY id LIMIT 1) WHERE user_id IS NULL;"
```

**Примечание:** После этого только первый пользователь (same92121@gmail.com) будет видеть эти транскрипции.

## Проверка изоляции данных

После исправления убедитесь, что:

1. Каждый пользователь видит только свои транскрипции
2. Транскрипции одного пользователя не отображаются другому
3. При создании новой транскрипции она автоматически привязывается к текущему пользователю

## Автоматический скрипт

Для автоматической проверки и исправления используйте:

```bash
cd /opt/whisperflow
chmod +x scripts/fix_user_isolation.sh
./scripts/fix_user_isolation.sh
```
