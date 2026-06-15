"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var NotificationConsumerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationConsumerService = void 0;
const common_1 = require("@nestjs/common");
let NotificationConsumerService = NotificationConsumerService_1 = class NotificationConsumerService {
    constructor() {
        this.logger = new common_1.Logger(NotificationConsumerService_1.name);
        this.maxRetries = 3;
        this.processedMessages = new Set();
    }
    async processMessage(message) {
        const messageId = message.id;
        if (this.processedMessages.has(messageId)) {
            this.logger.warn(`Duplicate message detected: ${messageId}`);
            return true;
        }
        try {
            this.logger.log(`Processing message: ${messageId}`);
            this.logger.log(`Type: ${message.type}, Title: ${message.title}`);
            await this.handleNotification(message);
            this.processedMessages.add(messageId);
            this.logger.log(`Successfully processed message: ${messageId}`);
            return true;
        }
        catch (error) {
            this.logger.error(`Failed to process message: ${messageId}`, error);
            const retryCount = message.retryCount || 0;
            if (retryCount < this.maxRetries) {
                this.logger.log(`Will retry message: ${messageId}. Retry count: ${retryCount + 1}`);
                return false;
            }
            this.logger.error(`Max retries exceeded for message: ${messageId}`);
            return false;
        }
    }
    async handleNotification(message) {
        await new Promise((resolve, reject) => {
            setTimeout(() => {
                if (Math.random() > 0.8) {
                    reject(new Error('Simulated processing error'));
                }
                else {
                    this.logger.log(`Notification processed: ${message.title}`);
                    resolve(true);
                }
            }, 100);
        });
    }
};
exports.NotificationConsumerService = NotificationConsumerService;
exports.NotificationConsumerService = NotificationConsumerService = NotificationConsumerService_1 = __decorate([
    (0, common_1.Injectable)()
], NotificationConsumerService);
//# sourceMappingURL=notification-consumer.service.js.map