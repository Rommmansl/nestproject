import { Test, TestingModule } from '@nestjs/testing';
import { NotificationController } from './notification.controller';
import { NotificationService } from './notification.service';
import { CreateNotificationDto, NotificationType } from './dto/create-notification.dto';

describe('NotificationController', () => {
  let controller: NotificationController;
  let service: NotificationService;

  const mockNotificationService = {
    sendNotification: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotificationController],
      providers: [
        {
          provide: NotificationService,
          useValue: mockNotificationService,
        },
      ],
    }).compile();

    controller = module.get<NotificationController>(NotificationController);
    service = module.get<NotificationService>(NotificationService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('sendNotification', () => {
    it('should send a notification successfully', async () => {
      const dto: CreateNotificationDto = {
        type: NotificationType.INFO,
        title: 'Test Notification',
        message: 'This is a test message',
      };

      const expectedResponse = {
        success: true,
        messageId: 'test-uuid',
        timestamp: new Date().toISOString(),
      };

      mockNotificationService.sendNotification.mockResolvedValue(expectedResponse);

      const result = await controller.sendNotification(dto);

      expect(result).toEqual(expectedResponse);
      expect(mockNotificationService.sendNotification).toHaveBeenCalledWith(dto);
    });

    it('should handle errors gracefully', async () => {
      const dto: CreateNotificationDto = {
        type: NotificationType.ERROR,
        title: 'Error Notification',
        message: 'Error occurred',
      };

      const errorResponse = {
        success: false,
        messageId: 'test-uuid',
        timestamp: new Date().toISOString(),
        error: 'Failed to send',
      };

      mockNotificationService.sendNotification.mockResolvedValue(errorResponse);

      const result = await controller.sendNotification(dto);

      expect(result.success).toBe(false);
      expect(result.error).toBeDefined();
    });
  });
});