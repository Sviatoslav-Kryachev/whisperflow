# 🔧 Быстрое исправление ошибки 500

## ❌ Проблема:
```
Failed to load resource: the server responded with a status of 500 (Internal Server Error)
transcripts/list?recent=true:1
```

**Причина:** В базе данных PostgreSQL отсутствует поле `duration_seconds`, но код пытается его прочитать.

## ✅ Решение 1: Обновить код (уже сделано)

Код теперь безопасно обрабатывает отсутствие поля `duration_seconds`.

**Выполните на VPS:**
```bash
cd /opt/whisperflow

# Подтянуть изменения
git pull origin main

# Перезапустить контейнер
docker compose restart app

# Проверить логи
docker compose logs app --tail=50
```

---

## ✅ Решение 2: Добавить поле в PostgreSQL (рекомендуется)

**Выполните на VPS:**
```bash
cd /opt/whisperflow

# Подключиться к PostgreSQL
sudo -u postgres psql whisperflow_db

# В PostgreSQL выполнить:
ALTER TABLE transcripts ADD COLUMN duration_seconds REAL;

# Выйти из PostgreSQL
\q
```

**Или одной командой:**
```bash
sudo -u postgres psql -d whisperflow_db -c "ALTER TABLE transcripts ADD COLUMN duration_seconds REAL;"
```

**Проверить, что поле добавлено:**
```bash
sudo -u postgres psql -d whisperflow_db -c "\d transcripts" | grep duration_seconds
```

---

## ✅ Решение 3: Пересобрать контейнер с mutagen

Если ошибка связана с отсутствием библиотеки `mutagen`:

**Выполните на VPS:**
```bash
cd /opt/whisperflow

# Подтянуть изменения
git pull origin main

# Остановить контейнер
docker compose down

# Пересобрать образ с mutagen
docker compose build --no-cache

# Запустить контейнер
docker compose up -d

# Проверить логи
docker compose logs app --tail=50
```

---

## 🔍 Проверка исправления

**1. Проверить логи:**
```bash
docker compose logs app --tail=100 | grep -i error
```

**2. Проверить работу API:**
```bash
curl http://localhost:8000/transcripts/list?recent=true
```

**3. Проверить в браузере:**
- Откройте https://app-toolbox.space
- Страница должна загружаться без ошибок 500
- Список транскрипций должен отображаться

---

## 📝 Резюме

**Быстрое исправление (код уже обновлен):**
1. `git pull origin main` на VPS
2. `docker compose restart app`
3. Проверить работу

**Полное исправление (рекомендуется):**
1. Добавить поле в PostgreSQL: `ALTER TABLE transcripts ADD COLUMN duration_seconds REAL;`
2. Обновить код и пересобрать контейнер
3. Проверить работу

**После исправления:**
- ✅ Ошибка 500 должна исчезнуть
- ✅ Список транскрипций должен загружаться
- ✅ Длительность аудио будет отображаться для новых файлов
