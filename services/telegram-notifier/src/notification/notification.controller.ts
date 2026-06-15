import { Controller, Post, Body, HttpCode, HttpStatus, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { NotificationService } from './notification.service';
import { SendNotificationDto } from './dto/send-notification.dto';
import { TelegramResponse } from '../telegram/interfaces/telegram-message.interface';

@ApiTags('notifications')
@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post('send')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Send notification to Telegram' })
  @ApiResponse({ status: 200, description: 'Notification sent successfully' })
  @ApiResponse({ status: 500, description: 'Failed to send notification' })
  async sendNotification(
    @Body() sendNotificationDto: SendNotificationDto,
  ): Promise<TelegramResponse> {
    return this.notificationService.sendToTelegram(sendNotificationDto);
  }

  @Get('health')
  @ApiOperation({ summary: 'Check Telegram Bot connection' })
  async checkHealth(): Promise<{ status: string }> {
    const isConnected = await this.notificationService.checkConnection();
    return {
      status: isConnected ? 'connected' : 'disconnected',
    };
  }
}