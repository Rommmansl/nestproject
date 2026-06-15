export interface NotificationMessage {
    id: string;
    type: 'info' | 'warning' | 'error' | 'success';
    title: string;
    message: string;
    metadata?: Record<string, any>;
    timestamp: string;
    retryCount?: number;
  }
  
  export interface MessageResponse {
    success: boolean;
    messageId: string;
    timestamp: string;
    error?: string;
  }