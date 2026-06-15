import { TelegramMessage, TelegramResponse } from './interfaces/telegram-message.interface';
export declare class TelegramService {
    private readonly logger;
    private readonly bot;
    private readonly baseUrl;
    constructor();
    sendMessage(chatId: string, text: string, options?: Partial<TelegramMessage>): Promise<TelegramResponse>;
    sendFormattedNotification(chatId: string, notification: {
        type: string;
        title: string;
        message: string;
        metadata?: Record<string, any>;
    }): Promise<TelegramResponse>;
    private getEmojiForType;
    testConnection(): Promise<boolean>;
}
