import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Producer Service (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/notifications (POST) - should create notification', () => {
    return request(app.getHttpServer())
      .post('/notifications')
      .send({
        type: 'info',
        title: 'E2E Test',
        message: 'This is an E2E test notification',
      })
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('success');
        expect(res.body).toHaveProperty('messageId');
      });
  });

  it('/notifications (POST) - should validate input', () => {
    return request(app.getHttpServer())
      .post('/notifications')
      .send({
        type: 'invalid-type',
      })
      .expect(400);
  });
});