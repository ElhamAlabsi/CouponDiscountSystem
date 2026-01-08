import { Module } from '@nestjs/common';
import { CouponAttemptsController } from './coupon-attempts.controller';
import { CouponAttemptsService } from './coupon-attempts.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CouponAttempts } from 'src/Entities';
import { UserModule } from 'src/user/user.module';
import { ProductModule } from 'src/product/product.module';
import { DiscountCardModule } from 'src/discount-card/discount-card.module';
import { RateLimiterService } from './rate-Limiter.service';

@Module({
  imports: [TypeOrmModule.forFeature([CouponAttempts]),
    UserModule, ProductModule, DiscountCardModule],
  controllers: [CouponAttemptsController],
  providers: [CouponAttemptsService, RateLimiterService]
})
export class CouponAttemptsModule { }
