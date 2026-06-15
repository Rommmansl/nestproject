import { Module } from '@nestjs/common';
import { TelegramModule } from './telegram/telegram.module';
import { NotificationModule } from './notification/notification.module';

@Module({
  imports: [TelegramModule, NotificationModule],
})
export class AppModule {}