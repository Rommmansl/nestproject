import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(new ValidationPipe({ // проверка входящих сообщений
    transform: true,
    whitelist: true,
  }));

  const config = new DocumentBuilder() // свагер
    .setTitle('Producer Service API')
    .setDescription('API for sending notifications via RabbitMQ')
    .setVersion('1.0')
    .addTag('notifications')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // добавление его по пути api

  await app.listen(process.env.PORT || 3001);
}
bootstrap();