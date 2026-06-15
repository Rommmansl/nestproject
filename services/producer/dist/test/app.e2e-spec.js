"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const request = require("supertest");
const app_module_1 = require("../src/app.module");
describe('Producer Service (e2e)', () => {
    let app;
    beforeAll(async () => {
        const moduleFixture = await testing_1.Test.createTestingModule({
            imports: [app_module_1.AppModule],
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
//# sourceMappingURL=app.e2e-spec.js.map