import { Controller } from '@nestjs/common';
import { CouponAttemptsService } from './coupon-attempts.service';
import { Get, Post, Param, Body } from '@nestjs/common';
import { ApplyCoupon } from 'src/DTOs/apply-coupon';

@Controller('coupon')
export class CouponAttemptsController {

    constructor(private service: CouponAttemptsService) { }

    @Post('/apply')
    applyCoupon(@Body() body: ApplyCoupon) {
        return this.service.couponRequest(body);
    }


}

