# nestproject

## Запуск

### Предварительные требования
- Node.js 18+
- npm 9+
- Docker & Docker Compose (опционально)
- RabbitMQ (автоматически через Docker)

### Установка и запуск

#### Способ 1: Полностью локальный запуск (без Docker)

```bash
# 1. Установка всех зависимостей
npm run install:all

# 2. Сборка всех сервисов
npm run build:all

# 3. Запуск RabbitMQ (если не установлен локально)
# Используйте Docker только для RabbitMQ:
docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3.12-management-alpine

# 4. Запуск всех сервисов одной командой
npm run start:all


#### Способ 2: Запуск с docker

docker-compose up -d