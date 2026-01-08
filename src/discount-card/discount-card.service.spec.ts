import { Test, TestingModule } from '@nestjs/testing';
import { DiscountCardService } from './discount-card.service';

describe('DiscountCardService', () => {
  let service: DiscountCardService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DiscountCardService],
    }).compile();

    service = module.get<DiscountCardService>(DiscountCardService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
