import { Test, TestingModule } from '@nestjs/testing';
import { RabbitMQService } from './rabbitmq.service';

describe('RabbitMQService', () => {
  let service: RabbitMQService;

  const mockConfig = {
    url: 'amqp://localhost:5672',
    queue: 'test-queue',
    exchange: 'test-exchange',
    routingKey: 'test.key',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RabbitMQService,
        {
          provide: 'RABBITMQ_CONFIG',
          useValue: mockConfig,
        },
      ],
    }).compile();

    service = module.get<RabbitMQService>(RabbitMQService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

});

// удалить