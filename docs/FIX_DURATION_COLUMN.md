# 🔧 Исправление: Добавление поля duration_seconds в PostgreSQL

## ❌ Проблема:
```
column transcripts.duration_seconds does not exist
```

## ✅ Решение: Добавить поле в PostgreSQL

**Выполните на VPS:**

```bash
cd /opt/whisperflow

# Добавить поле duration_seconds в таблицу transcripts
sudo -u postgres psql -d whisperflow_db -c "ALTER TABLE transcripts ADD COLUMN duration_seconds REAL;"
```

**Проверить, что поле добавлено:**
```bash
sudo -u postgres psql -d whisperflow_db -c "\d transcripts" | grep duration_seconds
```

**Перезапустить контейнер:**
```bash
docker compose restart app
```

**Проверить логи:**
```bash
docker compose logs app --tail=50 | grep -i error
```

**Должно быть:** НЕТ ошибок "column transcripts.duration_seconds does not exist"

---

## 📝 Альтернатива (если команда выше не работает):

**Подключиться к PostgreSQL напрямую:**
```bash
sudo -u postgres psql whisperflow_db
```

**В PostgreSQL выполнить:**
```sql
ALTER TABLE transcripts ADD COLUMN duration_seconds REAL;
```

**Проверить:**
```sql
\d transcripts
```

**Выйти:**
```sql
\q
```

**Перезапустить контейнер:**
```bash
docker compose restart app
```

---

## ✅ После исправления:

1. Ошибка 500 должна исчезнуть
2. Страница должна загружаться нормально
3. Длительность аудио будет отображаться для новых файлов (старые файлы будут иметь `null`)
