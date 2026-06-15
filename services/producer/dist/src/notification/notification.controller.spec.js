"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const notification_controller_1 = require("./notification.controller");
const notification_service_1 = require("./notification.service");
const create_notification_dto_1 = require("./dto/create-notification.dto");
describe('NotificationController', () => {
    let controller;
    let service;
    const mockNotificationService = {
        sendNotification: jest.fn(),
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [notification_controller_1.NotificationController],
            providers: [
                {
                    provide: notification_service_1.NotificationService,
                    useValue: mockNotificationService,
                },
            ],
        }).compile();
        controller = module.get(notification_controller_1.NotificationController);
        service = module.get(notification_service_1.NotificationService);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
    describe('sendNotification', () => {
        it('should send a notification successfully', async () => {
            const dto = {
                type: create_notification_dto_1.NotificationType.INFO,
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
            const dto = {
                type: create_notification_dto_1.NotificationType.ERROR,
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
//# sourceMappingURL=notification.controller.spec.js.map