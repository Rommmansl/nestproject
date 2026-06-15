import { Module } from '@nestjs/common';
import { RabbitMQModule } from './rabbitmq/rabbitmq.module';
import { NotificationModule } from './notification/notification.module';
import { ConfigModule } from './config/config.module';

@Module({
  imports: [
    ConfigModule,
    RabbitMQModule,
    NotificationModule,
  ],
})
export class AppModule {}