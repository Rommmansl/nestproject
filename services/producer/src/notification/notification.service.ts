import { Injectable, Logger } from '@nestjs/common';
import { RabbitMQService } from '../rabbitmq/rabbitmq.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { MessageResponse } from '../rabbitmq/interfaces/message.interface';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  constructor(private readonly rabbitMQService: RabbitMQService) {}

  async sendNotification(dto: CreateNotificationDto): Promise<MessageResponse> {
    this.logger.log(`Sending notification: ${dto.title}`);
    
    return this.rabbitMQService.sendMessage({// вызов rabbitMQ вызова
      type: dto.type,
      title: dto.title,
      message: dto.message,
      metadata: dto.metadata,
    });
  }
}