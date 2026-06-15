import { Module } from '@nestjs/common';
import { NotificationConsumerModule } from './notification-consumer/notification-consumer.module';

@Module({
  imports: [NotificationConsumerModule],
})
export class AppModule {}