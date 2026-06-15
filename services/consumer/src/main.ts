import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ, // подключение к RabbitMQ
      options: {
        urls: [process.env.RABBITMQ_URL || 'amqp://admin:admin123@localhost:5672'], // адрес
        queue: process.env.RABBITMQ_QUEUE || 'notifications', // очередь в RabbitMQ которую буду слушать
        queueOptions: {
          durable: true, // не обновлять очередь
        },
        noAck: false, // параметр чтобы не удалять автоматически сообщение из очереди
        prefetchCount: 1, // считать сообщения по одному
      },
    },
  );

  await app.listen();
  console.log('Consumer service is listening for messages...');
}
bootstrap();