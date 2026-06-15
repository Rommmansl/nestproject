"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var RabbitMQService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RabbitMQService = void 0;
const common_1 = require("@nestjs/common");
const amqp = require("amqp-connection-manager");
const uuid_1 = require("uuid");
let RabbitMQService = RabbitMQService_1 = class RabbitMQService {
    constructor(config) {
        this.config = config;
        this.logger = new common_1.Logger(RabbitMQService_1.name);
        this.maxRetries = 3;
        this.retryDelay = 1000;
        this.initializeConnection();
    }
    initializeConnection() {
        this.connection = amqp.connect(this.config.url);
        this.connection.on('connect', () => {
            this.logger.log('Connected to RabbitMQ');
        });
        this.connection.on('disconnect', (err) => {
            this.logger.error('Disconnected from RabbitMQ', err);
        });
        this.channelWrapper = this.connection.createChannel({
            json: true,
            confirm: true,
            setup: async (channel) => {
                await channel.assertExchange(this.config.exchange, 'topic', { durable: true });
                await channel.assertQueue(this.config.queue, {
                    durable: true,
                });
                await channel.bindQueue(this.config.queue, this.config.exchange, this.config.routingKey);
            },
        });
    }
    async sendMessage(message) {
        const notificationMessage = {
            ...message,
            id: (0, uuid_1.v4)(),
            timestamp: new Date().toISOString(),
        };
        return this.sendWithRetry(notificationMessage, this.maxRetries);
    }
    async sendWithRetry(message, retriesLeft) {
        try {
            const publishOptions = {
                persistent: true,
                messageId: message.id,
                contentType: 'application/json',
                headers: {
                    'x-retry-count': message.retryCount || 0,
                },
            };
            await this.channelWrapper.publish(this.config.exchange, this.config.routingKey, message, publishOptions);
            this.logger.log(`Message sent successfully: ${message.id}`);
            return {
                success: true,
                messageId: message.id,
                timestamp: message.timestamp,
            };
        }
        catch (error) {
            this.logger.error(`Failed to send message: ${message.id}`, error);
            if (retriesLeft > 0) {
                this.logger.log(`Retrying message: ${message.id}. Attempts left: ${retriesLeft}`);
                await this.delay(this.retryDelay);
                return this.sendWithRetry({ ...message, retryCount: (message.retryCount || 0) + 1 }, retriesLeft - 1);
            }
            return {
                success: false,
                messageId: message.id,
                timestamp: message.timestamp,
                error: error.message,
            };
        }
    }
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    async onModuleDestroy() {
        await this.channelWrapper?.close();
        await this.connection?.close();
    }
};
exports.RabbitMQService = RabbitMQService;
exports.RabbitMQService = RabbitMQService = RabbitMQService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('RABBITMQ_CONFIG')),
    __metadata("design:paramtypes", [Object])
], RabbitMQService);
//# sourceMappingURL=rabbitmq.service.js.map