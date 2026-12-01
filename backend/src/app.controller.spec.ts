import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('getHealth', () => {
    it('should return UP status for EcoTrack REST API', () => {
      const result = appController.getHealth();
      expect(result.status).toBe('UP');
      expect(result.service).toBe('EcoTrack REST API');
    });
  });
});
