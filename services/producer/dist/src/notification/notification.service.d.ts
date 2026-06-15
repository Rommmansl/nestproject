import { RabbitMQService } from '../rabbitmq/rabbitmq.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { MessageResponse } from '../rabbitmq/interfaces/message.interface';
export declare class NotificationService {
    private readonly rabbitMQService;
    private readonly logger;
    constructor(rabbitMQService: RabbitMQService);
    sendNotification(dto: CreateNotificationDto): Promise<MessageResponse>;
}
