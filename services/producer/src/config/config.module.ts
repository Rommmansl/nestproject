import { Module } from '@nestjs/common';

@Module({})
export class ConfigModule {
  static forRoot() {
    return {
      module: ConfigModule,
      providers: [
        {
          provide: 'RABBITMQ_CONFIG',
          useValue: {
            url: process.env.RABBITMQ_URL || 'amqp://admin:admin123@localhost:5672',
            queue: process.env.RABBITMQ_QUEUE || 'notifications',
            exchange: 'notification_exchange',
            routingKey: 'notification.created',
          },
        },
      ],
      exports: ['RABBITMQ_CONFIG'],
    };
  }
}