import { NotificationService } from './notification.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { MessageResponse } from '../rabbitmq/interfaces/message.interface';
export declare class NotificationController {
    private readonly notificationService;
    constructor(notificationService: NotificationService);
    sendNotification(createNotificationDto: CreateNotificationDto): Promise<MessageResponse>;
}
