import { Module, Global } from '@nestjs/common';
import { TelegramService } from './telegram.service';

@Global() // так же как с rmq можно использовать не импортируя
@Module({
  providers: [TelegramService],
  exports: [TelegramService],
})
export class TelegramModule {}