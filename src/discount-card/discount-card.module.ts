import { Module } from '@nestjs/common';
import { DiscountCardController } from './discount-card.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DiscountCards } from 'src/Entities';
import { DiscountCardService } from './discount-card.service';

@Module({
  imports: [TypeOrmModule.forFeature([DiscountCards])],
  controllers: [DiscountCardController],
  providers: [DiscountCardService],
  exports: [DiscountCardService]
})
export class DiscountCardModule { }
