import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { TelegramMessage, TelegramResponse } from './interfaces/telegram-message.interface';

@Injectable()
export class TelegramService {
  private readonly logger = new Logger(TelegramService.name);
  private readonly bot: AxiosInstance;
  private readonly baseUrl: string;

  constructor() {
    const botToken = process.env.TELEGRAM_BOT_TOKEN || 'your_bot_token';
    this.baseUrl = `https://api.telegram.org/bot${botToken}`;
    
    this.bot = axios.create({
      baseURL: this.baseUrl,
      timeout: 10000,
    });
  }

  async sendMessage(
    chatId: string,
    text: string,
    options?: Partial<TelegramMessage>,
  ): Promise<TelegramResponse> {
    try {
      const message: TelegramMessage = {
        chat_id: chatId,
        text: text,
        parse_mode: 'HTML',
        ...options,
      };

      this.logger.log(`Sending message to chat ${chatId}`);
      
      const response = await this.bot.post<TelegramResponse>('/sendMessage', message);
      
      if (response.data.ok) {
        this.logger.log(`Message sent successfully to chat ${chatId}`);
      } else {
        this.logger.error(`Failed to send message: ${response.data.description}`);
      }
      
      return response.data;
    } catch (error) {
      this.logger.error('Error sending Telegram message', error);
      throw new HttpException(
        'Failed to send Telegram message',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async sendFormattedNotification(
    chatId: string,
    notification: {
      type: string;
      title: string;
      message: string;
      metadata?: Record<string, any>;
    },
  ): Promise<TelegramResponse> {
    const emoji = this.getEmojiForType(notification.type);
    const timestamp = new Date().toLocaleString();
    
    const formattedText = [
      `${emoji} <b>${notification.type.toUpperCase()}</b>`,
      `📌 <b>${notification.title}</b>`,
      ``,
      `📝 ${notification.message}`,
      ``,
      `🕐 <i>${timestamp}</i>`,
      notification.metadata ? `\n📎 <code>${JSON.stringify(notification.metadata, null, 2)}</code>` : '',
    ].join('\n');

    return this.sendMessage(chatId, formattedText);
  }

  private getEmojiForType(type: string): string {
    const emojiMap = {
      info: 'ℹ️',
      warning: '⚠️',
      error: '❌',
      success: '✅',
    };
    return emojiMap[type] || '📢';
  }

  async testConnection(): Promise<boolean> {
    try {
      const response = await this.bot.get('/getMe');
      this.logger.log(`Bot connected: @${response.data.result.username}`);
      return true;
    } catch (error) {
      this.logger.error('Failed to connect to Telegram Bot API', error);
      return false;
    }
  }
}