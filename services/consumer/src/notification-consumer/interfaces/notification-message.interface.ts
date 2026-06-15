export interface NotificationMessage {
    id: string;
    type: 'info' | 'warning' | 'error' | 'success';
    title: string;
    message: string;
    metadata?: Record<string, any>;
    timestamp: string;
    retryCount?: number;
  }