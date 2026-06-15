import { RmqContext } from '@nestjs/microservices';
import { NotificationConsumerService } from './notification-consumer.service';
import { NotificationMessage } from './interfaces/notification-message.interface';
export declare class NotificationConsumerController {
    private readonly notificationConsumerService;
    constructor(notificationConsumerService: NotificationConsumerService);
    handleNotificationCreated(message: NotificationMessage, context: RmqContext): Promise<void>;
}
