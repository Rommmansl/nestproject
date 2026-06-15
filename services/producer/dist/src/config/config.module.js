"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var ConfigModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigModule = void 0;
const common_1 = require("@nestjs/common");
let ConfigModule = ConfigModule_1 = class ConfigModule {
    static forRoot() {
        return {
            module: ConfigModule_1,
            providers: [
                {
                    provide: 'RABBITMQ_CONFIG',
                    useValue: {
                        url: process.env.RABBITMQ_URL || 'amqp://admin:admin123@localhost:5672',
                        queue: process.env.RABBITMQ_QUEUE || 'notifications',
                        exchange: 'notification_exchange',
                        routingKey: 'notification.created',
                    },
                },
            ],
            exports: ['RABBITMQ_CONFIG'],
        };
    }
};
exports.ConfigModule = ConfigModule;
exports.ConfigModule = ConfigModule = ConfigModule_1 = __decorate([
    (0, common_1.Module)({})
], ConfigModule);
//# sourceMappingURL=config.module.js.map