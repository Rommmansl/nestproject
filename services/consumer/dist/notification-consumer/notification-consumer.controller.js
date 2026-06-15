"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationConsumerController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const notification_consumer_service_1 = require("./notification-consumer.service");
let NotificationConsumerController = class NotificationConsumerController {
    constructor(notificationConsumerService) {
        this.notificationConsumerService = notificationConsumerService;
    }
    async handleNotificationCreated(message, context) {
        const channel = context.getChannelRef();
        const originalMsg = context.getMessage();
        try {
            const success = await this.notificationConsumerService.processMessage(message);
            if (success) {
                channel.ack(originalMsg);
            }
            else {
                channel.nack(originalMsg, false, false);
            }
        }
        catch (error) {
            channel.nack(originalMsg, false, false);
        }
    }
};
exports.NotificationConsumerController = NotificationConsumerController;
__decorate([
    (0, microservices_1.MessagePattern)('notification.created'),
    __param(0, (0, microservices_1.Payload)()),
    __param(1, (0, microservices_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, microservices_1.RmqContext]),
    __metadata("design:returntype", Promise)
], NotificationConsumerController.prototype, "handleNotificationCreated", null);
exports.NotificationConsumerController = NotificationConsumerController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [notification_consumer_service_1.NotificationConsumerService])
], NotificationConsumerController);
//# sourceMappingURL=notification-consumer.controller.js.map