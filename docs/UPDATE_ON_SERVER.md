# Обновление приложения на сервере (VPS)

Выполняйте на VPS в каталоге проекта (обычно `/opt/whisperflow` или где развёрнут репозиторий).

## Быстрое обновление (после `git push`)

```bash
cd /opt/whisperflow   # или ваш путь к проекту

git pull origin main
docker compose up -d --build
```

`--build` пересоберёт образ (в т.ч. новый frontend) и перезапустит контейнер.

## Проверка

```bash
docker compose ps
docker compose logs app --tail=50
```

## Полная пересборка (без кэша)

Если менялись `Dockerfile`, `requirements.txt` или нужно гарантированно пересобрать всё:

```bash
git pull origin main
docker compose down
docker compose build --no-cache
docker compose up -d
```
