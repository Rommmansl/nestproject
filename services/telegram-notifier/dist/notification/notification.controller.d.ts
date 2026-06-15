import { NotificationService } from './notification.service';
import { SendNotificationDto } from './dto/send-notification.dto';
import { TelegramResponse } from '../telegram/interfaces/telegram-message.interface';
export declare class NotificationController {
    private readonly notificationService;
    constructor(notificationService: NotificationService);
    sendNotification(sendNotificationDto: SendNotificationDto): Promise<TelegramResponse>;
    checkHealth(): Promise<{
        status: string;
    }>;
}
