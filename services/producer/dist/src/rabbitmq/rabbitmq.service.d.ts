import { OnModuleDestroy } from '@nestjs/common';
import { NotificationMessage, MessageResponse } from './interfaces/message.interface';
export declare class RabbitMQService implements OnModuleDestroy {
    private readonly config;
    private readonly logger;
    private connection;
    private channelWrapper;
    private readonly maxRetries;
    private readonly retryDelay;
    constructor(config: {
        url: string;
        queue: string;
        exchange: string;
        routingKey: string;
    });
    private initializeConnection;
    sendMessage(message: Omit<NotificationMessage, 'id' | 'timestamp'>): Promise<MessageResponse>;
    private sendWithRetry;
    private delay;
    onModuleDestroy(): Promise<void>;
}
