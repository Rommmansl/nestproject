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
var NotificationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const common_1 = require("@nestjs/common");
const telegram_service_1 = require("../telegram/telegram.service");
let NotificationService = NotificationService_1 = class NotificationService {
    constructor(telegramService) {
        this.telegramService = telegramService;
        this.logger = new common_1.Logger(NotificationService_1.name);
    }
    async sendToTelegram(dto) {
        this.logger.log(`Sending notification to Telegram chat: ${dto.chatId}`);
        return this.telegramService.sendFormattedNotification(dto.chatId, {
            type: dto.type,
            title: dto.title,
            message: dto.message,
            metadata: dto.metadata,
        });
    }
    async checkConnection() {
        return this.telegramService.testConnection();
    }
};
exports.NotificationService = NotificationService;
exports.NotificationService = NotificationService = NotificationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [telegram_service_1.TelegramService])
], NotificationService);
//# sourceMappingURL=notification.service.js.map