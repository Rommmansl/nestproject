import { Injectable, Logger } from '@nestjs/common';
import { NotificationMessage } from './interfaces/notification-message.interface';

@Injectable()
export class NotificationConsumerService {
  private readonly logger = new Logger(NotificationConsumerService.name);
  private readonly maxRetries = 3; // 3 попытки перед удалением сообщения будет
  private processedMessages = new Set<string>(); // чтобы не обрабатывать обработанные сообщения

  async processMessage(message: NotificationMessage): Promise<boolean> {
    const messageId = message.id;

    if (this.processedMessages.has(messageId)) {
      this.logger.warn(`Duplicate message detected: ${messageId}`);
      return true;
    }

    try {
      this.logger.log(`Processing message: ${messageId}`);
      this.logger.log(`Type: ${message.type}, Title: ${message.title}`);
      
      await this.handleNotification(message);
      
      this.processedMessages.add(messageId);
      
      this.logger.log(`Successfully processed message: ${messageId}`);
      return true;
    } catch (error) {
      this.logger.error(`Failed to process message: ${messageId}`, error);
      
      const retryCount = message.retryCount || 0;
      if (retryCount < this.maxRetries) {
        this.logger.log(`Will retry message: ${messageId}. Retry count: ${retryCount + 1}`);
        return false;
      }
      
      this.logger.error(`Max retries exceeded for message: ${messageId}`);
      return false;
    }
  }

  private async handleNotification(message: NotificationMessage): Promise<void> {
    await new Promise((resolve, reject) => {
      setTimeout(() => { // таймаут на секунду, иммитация работы типо. Так то сюда как раз можно добавить вызов сервиса работы с телеграммом 
        if (Math.random() > 0.8) {// просто случайный момент, так тут можно в базу сообщение добавить или отправить куда-то если надо будет
          reject(new Error('Simulated processing error'));
        } else {
          this.logger.log(`Notification processed: ${message.title}`);
          resolve(true);
        }
      }, 100);
    });
  }
}