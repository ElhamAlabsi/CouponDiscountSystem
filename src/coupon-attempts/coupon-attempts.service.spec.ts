import { Test, TestingModule } from '@nestjs/testing';
import { CouponAttemptsService } from './coupon-attempts.service';

describe('CouponAttemptsService', () => {
  let service: CouponAttemptsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CouponAttemptsService],
    }).compile();

    service = module.get<CouponAttemptsService>(CouponAttemptsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
