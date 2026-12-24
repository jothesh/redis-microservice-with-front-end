import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: AppService,
          useValue: {},
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('getGreetingMessage', () => {
    it('returns a JSON greeting for the requested name', () => {
      const result = appController.getGreetingMessage('Ada');

      expect(JSON.parse(result)).toEqual({ message: 'Hello Ada' });
    });
  });
});
