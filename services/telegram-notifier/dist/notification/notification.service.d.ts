import { TelegramService } from '../telegram/telegram.service';
import { SendNotificationDto } from './dto/send-notification.dto';
import { TelegramResponse } from '../telegram/interfaces/telegram-message.interface';
export declare class NotificationService {
    private readonly telegramService;
    private readonly logger;
    constructor(telegramService: TelegramService);
    sendToTelegram(dto: SendNotificationDto): Promise<TelegramResponse>;
    checkConnection(): Promise<boolean>;
}
