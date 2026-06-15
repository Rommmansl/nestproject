"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const rabbitmq_service_1 = require("./rabbitmq.service");
describe('RabbitMQService', () => {
    let service;
    const mockConfig = {
        url: 'amqp://localhost:5672',
        queue: 'test-queue',
        exchange: 'test-exchange',
        routingKey: 'test.key',
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                rabbitmq_service_1.RabbitMQService,
                {
                    provide: 'RABBITMQ_CONFIG',
                    useValue: mockConfig,
                },
            ],
        }).compile();
        service = module.get(rabbitmq_service_1.RabbitMQService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=rabbitmq.service.spec.js.map