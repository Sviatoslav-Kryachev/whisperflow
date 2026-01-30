#!/bin/bash
# Обновление WhisperFlow на VPS: git pull + пересборка и перезапуск контейнера.
# Запуск: bash scripts/update_on_server.sh
# Лучше выполнять из корня проекта: cd /opt/whisperflow && bash scripts/update_on_server.sh

set -e

echo "=================================="
echo "Обновление WhisperFlow на сервере"
echo "=================================="
echo ""

git pull origin main
echo ""
echo "Пересборка и перезапуск..."
docker compose up -d --build

echo ""
echo "Готово. Проверка:"
docker compose ps
echo ""
docker compose logs app --tail=20
