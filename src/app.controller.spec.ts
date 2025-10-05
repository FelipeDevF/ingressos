import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

process.env.NODE_ENV = 'test';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn().mockImplementation((key: string) => {
              if (key === 'app.name') {
                return 'Ingressos API';
              }
              return undefined;
            }),
          },
        },
      ],
    }).compile();

    appController = moduleRef.get<AppController>(AppController);
  });

  describe('getHealth', () => {
    it('should return service health status', () => {
      const health = appController.getHealth();

      expect(health).toEqual(
        expect.objectContaining({
          status: 'ok',
          service: 'Ingressos API',
        }),
      );
      expect(Date.parse(health.timestamp)).not.toBeNaN();
    });
  });
});
