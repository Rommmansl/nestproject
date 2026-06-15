import { NotificationMessage } from './interfaces/notification-message.interface';
export declare class NotificationConsumerService {
    private readonly logger;
    private readonly maxRetries;
    private processedMessages;
    processMessage(message: NotificationMessage): Promise<boolean>;
    private handleNotification;
}
