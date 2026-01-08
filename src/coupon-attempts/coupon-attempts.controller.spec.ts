import { Test, TestingModule } from '@nestjs/testing';
import { CouponAttemptsController } from './coupon-attempts.controller';

describe('CouponAttemptsController', () => {
  let controller: CouponAttemptsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CouponAttemptsController],
    }).compile();

    controller = module.get<CouponAttemptsController>(CouponAttemptsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
