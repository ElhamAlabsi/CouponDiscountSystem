import { Test, TestingModule } from '@nestjs/testing';
import { DiscountCardController } from './discount-card.controller';

describe('DiscountCardController', () => {
  let controller: DiscountCardController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DiscountCardController],
    }).compile();

    controller = module.get<DiscountCardController>(DiscountCardController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
