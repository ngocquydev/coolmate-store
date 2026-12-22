import { Test, type TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HealthService } from './v1/monitoring/health/health.service.js';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const mockHealthService: Pick<
      HealthService,
      'checkReadiness' | 'checkLiveness'
    > = {
      checkReadiness: vi.fn().mockResolvedValue({
        status: 'ok',
        message: 'API đang hoạt động',
        timestamp: new Date().toISOString(),
        uptime: 12.5,
        checks: {
          postgres: { status: 'up', latencyMs: 2.1 },
          redis: { status: 'up', latencyMs: 1.2 },
          memory: {
            status: 'up',
            heapUsedMB: 45,
            heapTotalMB: 80,
            rssMB: 110,
          },
        },
      }),
      checkLiveness: vi.fn().mockReturnValue({
        status: 'ok',
        message: 'API đang hoạt động',
        timestamp: new Date().toISOString(),
        uptime: 12.5,
      }),
    };

    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        { provide: HealthService, useValue: mockHealthService },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('healthy', () => {
    it('should return deep health status ok and component checks', async () => {
      const result = await appController.getActionAPI();
      expect(result.status).toBe('ok');
      expect(result.message).toBe('API đang hoạt động');
      expect(result.checks.postgres.status).toBe('up');
      expect(result.checks.redis.status).toBe('up');
      expect(result.checks.memory.status).toBe('up');
    });

    it('should return liveness probe ok payload', () => {
      const result = appController.getLiveness();
      expect(result.status).toBe('ok');
      expect(typeof result.uptime).toBe('number');
    });
  });
});
