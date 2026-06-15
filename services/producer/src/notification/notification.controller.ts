import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { NotificationService } from './notification.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { MessageResponse } from '../rabbitmq/interfaces/message.interface';

@ApiTags('notifications')
@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Send notification to queue' })
  @ApiResponse({ 
    status: 201, 
    description: 'Notification sent successfully',
  })
  @ApiResponse({ 
    status: 500, 
    description: 'Failed to send notification',
  })
  async sendNotification(
    @Body() createNotificationDto: CreateNotificationDto,
  ): Promise<MessageResponse> {
    return this.notificationService.sendNotification(createNotificationDto);
  }
}