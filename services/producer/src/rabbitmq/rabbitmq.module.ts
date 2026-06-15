import { Module, Global } from '@nestjs/common';
import { RabbitMQService } from './rabbitmq.service';
import { ConfigModule } from '../config/config.module';

@Global()// не надо модель явно прописывать
@Module({
  imports: [ConfigModule.forRoot()],
  providers: [RabbitMQService],
  exports: [RabbitMQService],
})
export class RabbitMQModule {}