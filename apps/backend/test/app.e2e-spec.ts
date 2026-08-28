import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';

describe('CalculatorController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('POST /add returns the sum (DTO validation path)', () => {
    return request(app.getHttpServer())
      .post('/add')
      .send({ a: 2, b: 3 })
      .expect(201)
      .expect({ result: 5 });
  });

  it('POST /divide with b: 0 returns 400', () => {
    return request(app.getHttpServer())
      .post('/divide')
      .send({ a: 1, b: 0 })
      .expect(400)
      .expect(({ body }) => {
        expect(body.message).toBe('Division by zero');
      });
  });

  it('GET /health returns 200 and { status: "ok" }', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect(200)
      .expect({ status: 'ok' });
  });
});
