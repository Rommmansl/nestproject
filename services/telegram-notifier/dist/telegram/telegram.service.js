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
var TelegramService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelegramService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("axios");
let TelegramService = TelegramService_1 = class TelegramService {
    constructor() {
        this.logger = new common_1.Logger(TelegramService_1.name);
        const botToken = process.env.TELEGRAM_BOT_TOKEN || 'your_bot_token';
        this.baseUrl = `https://api.telegram.org/bot${botToken}`;
        this.bot = axios_1.default.create({
            baseURL: this.baseUrl,
            timeout: 10000,
        });
    }
    async sendMessage(chatId, text, options) {
        try {
            const message = {
                chat_id: chatId,
                text: text,
                parse_mode: 'HTML',
                ...options,
            };
            this.logger.log(`Sending message to chat ${chatId}`);
            const response = await this.bot.post('/sendMessage', message);
            if (response.data.ok) {
                this.logger.log(`Message sent successfully to chat ${chatId}`);
            }
            else {
                this.logger.error(`Failed to send message: ${response.data.description}`);
            }
            return response.data;
        }
        catch (error) {
            this.logger.error('Error sending Telegram message', error);
            throw new common_1.HttpException('Failed to send Telegram message', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async sendFormattedNotification(chatId, notification) {
        const emoji = this.getEmojiForType(notification.type);
        const timestamp = new Date().toLocaleString();
        const formattedText = [
            `${emoji} <b>${notification.type.toUpperCase()}</b>`,
            `📌 <b>${notification.title}</b>`,
            ``,
            `📝 ${notification.message}`,
            ``,
            `🕐 <i>${timestamp}</i>`,
            notification.metadata ? `\n📎 <code>${JSON.stringify(notification.metadata, null, 2)}</code>` : '',
        ].join('\n');
        return this.sendMessage(chatId, formattedText);
    }
    getEmojiForType(type) {
        const emojiMap = {
            info: 'ℹ️',
            warning: '⚠️',
            error: '❌',
            success: '✅',
        };
        return emojiMap[type] || '📢';
    }
    async testConnection() {
        try {
            const response = await this.bot.get('/getMe');
            this.logger.log(`Bot connected: @${response.data.result.username}`);
            return true;
        }
        catch (error) {
            this.logger.error('Failed to connect to Telegram Bot API', error);
            return false;
        }
    }
};
exports.TelegramService = TelegramService;
exports.TelegramService = TelegramService = TelegramService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TelegramService);
//# sourceMappingURL=telegram.service.js.map