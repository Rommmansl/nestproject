export interface TelegramMessage {
    chat_id: string;
    text: string;
    parse_mode?: 'HTML' | 'Markdown' | 'MarkdownV2';
    disable_web_page_preview?: boolean;
    disable_notification?: boolean;
  }
  
  export interface TelegramResponse {
    ok: boolean;
    result?: any;
    error_code?: number;
    description?: string;
  }