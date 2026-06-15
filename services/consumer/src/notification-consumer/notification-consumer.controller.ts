import { Controller } from '@nestjs/common';
import { Ctx, MessagePattern, Payload, RmqContext } from '@nestjs/microservices';
import { NotificationConsumerService } from './notification-consumer.service';
import { NotificationMessage } from './interfaces/notification-message.interface';

@Controller()
export class NotificationConsumerController {
  constructor(
    private readonly notificationConsumerService: NotificationConsumerService,
  ) {}

  @MessagePattern('notification.created')
  async handleNotificationCreated(
    @Payload() message: NotificationMessage, // так будет приходить сообщение
    @Ctx() context: RmqContext, // контекст RabbitMQ с информацией о канале и сообщении
  ): Promise<void> {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();

    try {
      const success = await this.notificationConsumerService.processMessage(message);
      
      if (success) {
        channel.ack(originalMsg); // удалим сообщение
      } else {
        channel.nack(originalMsg, false, false); // сообщение отклоняется но в очередь не вернется
      }
    } catch (error) {
      channel.nack(originalMsg, false, false);
    }
  }
}