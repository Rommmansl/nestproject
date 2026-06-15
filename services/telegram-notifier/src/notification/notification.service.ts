import { Injectable, Logger } from '@nestjs/common';
import { TelegramService } from '../telegram/telegram.service';
import { SendNotificationDto } from './dto/send-notification.dto';
import { TelegramResponse } from '../telegram/interfaces/telegram-message.interface';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  constructor(private readonly telegramService: TelegramService) {}

  async sendToTelegram(dto: SendNotificationDto): Promise<TelegramResponse> {
    this.logger.log(`Sending notification to Telegram chat: ${dto.chatId}`);
    
    return this.telegramService.sendFormattedNotification(
      dto.chatId,
      {
        type: dto.type,
        title: dto.title,
        message: dto.message,
        metadata: dto.metadata,
      },
    );
  }

  async checkConnection(): Promise<boolean> {
    return this.telegramService.testConnection();
  }
}