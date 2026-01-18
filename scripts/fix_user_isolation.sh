#!/bin/bash
# Скрипт для исправления изоляции данных по пользователям
# Удаляет все транскрипции и папки без user_id

DB_NAME="whisperflow_db"
DB_USER="whisperflow_user"

echo "=== Проверка изоляции данных ==="

# Проверить транскрипции без user_id
TRANSCRIPTS_NULL=$(sudo -u postgres psql -d $DB_NAME -t -c "SELECT COUNT(*) FROM transcripts WHERE user_id IS NULL;")
echo "Транскрипций без user_id: $TRANSCRIPTS_NULL"

# Проверить папки без user_id
FOLDERS_NULL=$(sudo -u postgres psql -d $DB_NAME -t -c "SELECT COUNT(*) FROM folders WHERE user_id IS NULL;")
echo "Папок без user_id: $FOLDERS_NULL"

if [ "$TRANSCRIPTS_NULL" -gt 0 ] || [ "$FOLDERS_NULL" -gt 0 ]; then
    echo ""
    echo "⚠️  Обнаружены данные без user_id!"
    echo ""
    echo "Что делать:"
    echo "1. Удалить все транскрипции без user_id (рекомендуется):"
    echo "   sudo -u postgres psql -d $DB_NAME -c \"DELETE FROM transcripts WHERE user_id IS NULL;\""
    echo ""
    echo "2. Удалить все папки без user_id:"
    echo "   sudo -u postgres psql -d $DB_NAME -c \"DELETE FROM folders WHERE user_id IS NULL;\""
    echo ""
    echo "3. ИЛИ привязать их к первому пользователю (если это ваши данные):"
    echo "   sudo -u postgres psql -d $DB_NAME -c \"UPDATE transcripts SET user_id = (SELECT id FROM users ORDER BY id LIMIT 1) WHERE user_id IS NULL;\""
    echo "   sudo -u postgres psql -d $DB_NAME -c \"UPDATE folders SET user_id = (SELECT id FROM users ORDER BY id LIMIT 1) WHERE user_id IS NULL;\""
    echo ""
    read -p "Удалить все данные без user_id? (y/N): " confirm
    if [ "$confirm" = "y" ] || [ "$confirm" = "Y" ]; then
        echo "Удаление транскрипций без user_id..."
        sudo -u postgres psql -d $DB_NAME -c "DELETE FROM transcripts WHERE user_id IS NULL;"
        echo "Удаление папок без user_id..."
        sudo -u postgres psql -d $DB_NAME -c "DELETE FROM folders WHERE user_id IS NULL;"
        echo "✅ Данные без user_id удалены"
    else
        echo "Операция отменена"
    fi
else
    echo "✅ Все данные имеют user_id"
fi

echo ""
echo "=== Статистика по пользователям ==="
sudo -u postgres psql -d $DB_NAME -c "SELECT user_id, COUNT(*) as count FROM transcripts WHERE user_id IS NOT NULL GROUP BY user_id ORDER BY user_id;"
