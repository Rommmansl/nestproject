export declare enum NotificationType {
    INFO = "info",
    WARNING = "warning",
    ERROR = "error",
    SUCCESS = "success"
}
export declare class CreateNotificationDto {
    type: NotificationType;
    title: string;
    message: string;
    metadata?: Record<string, any>;
}
