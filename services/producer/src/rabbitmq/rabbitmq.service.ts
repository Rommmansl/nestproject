import { Injectable, Inject, OnModuleDestroy, Logger } from '@nestjs/common';
import * as amqp from 'amqp-connection-manager';
import { ChannelWrapper } from 'amqp-connection-manager';
import { v4 as uuidv4 } from 'uuid';
import { NotificationMessage, MessageResponse } from './interfaces/message.interface';
import { Options, ConfirmChannel } from 'amqplib';  // типы amqplib

@Injectable()
export class RabbitMQService implements OnModuleDestroy {
  private readonly logger = new Logger(RabbitMQService.name);
  private connection: amqp.AmqpConnectionManager;
  private channelWrapper: ChannelWrapper;
  private readonly maxRetries = 3;
  private readonly retryDelay = 1000;

  constructor(
    @Inject('RABBITMQ_CONFIG')
    private readonly config: { url: string; queue: string; exchange: string; routingKey: string },
  ) {
    this.initializeConnection();
  }

  private initializeConnection(): void {
    this.connection = amqp.connect(this.config.url);
    
    this.connection.on('connect', () => {
      this.logger.log('Connected to RabbitMQ');
    });
    
    this.connection.on('disconnect', (err) => {
      this.logger.error('Disconnected from RabbitMQ', err);
    });

    this.channelWrapper = this.connection.createChannel({ // создаем канал для RabbitMQ
      json: true,
      confirm: true, 
      setup: async (channel: ConfirmChannel) => {// функция вызываемая при создании канала
        await channel.assertExchange(this.config.exchange, 'topic', { durable: true }); // точно созданется обменник
        await channel.assertQueue(this.config.queue, { // точно создана очередь
          durable: true, // сохраним очередь точно
        });
        await channel.bindQueue(this.config.queue, this.config.exchange, this.config.routingKey); // связываем их
      },
    });
  }

  async sendMessage(message: Omit<NotificationMessage, 'id' | 'timestamp'>): Promise<MessageResponse> {
    const notificationMessage: NotificationMessage = {
      ...message,
      id: uuidv4(),
      timestamp: new Date().toISOString(),
    };

    return this.sendWithRetry(notificationMessage, this.maxRetries);
  }

  private async sendWithRetry(
    message: NotificationMessage,
    retriesLeft: number,
  ): Promise<MessageResponse> {
    try {
      const publishOptions: Options.Publish = {
        persistent: true,
        messageId: message.id,
        contentType: 'application/json',
        headers: {
          'x-retry-count': message.retryCount || 0,
        },
      };

      await this.channelWrapper.publish( // отправка сообщения
        this.config.exchange,
        this.config.routingKey,
        message,
        publishOptions,
      );

      this.logger.log(`Message sent successfully: ${message.id}`);
      
      return {
        success: true,
        messageId: message.id,
        timestamp: message.timestamp,
      };
    } catch (error) {
      this.logger.error(`Failed to send message: ${message.id}`, error);

      if (retriesLeft > 0) {
        this.logger.log(`Retrying message: ${message.id}. Attempts left: ${retriesLeft}`);
        await this.delay(this.retryDelay);
        return this.sendWithRetry(
          { ...message, retryCount: (message.retryCount || 0) + 1 },
          retriesLeft - 1,
        );
      }

      return {
        success: false,
        messageId: message.id,
        timestamp: message.timestamp,
        error: error.message,
      };
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async onModuleDestroy(): Promise<void> {
    await this.channelWrapper?.close();
    await this.connection?.close();
  }
}