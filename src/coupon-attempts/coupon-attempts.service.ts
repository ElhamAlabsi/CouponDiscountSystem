import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CouponAttempts, DiscountCards, Products, Users } from 'src/Entities';
import { UserService } from 'src/user/user.service';
import { ProductService } from 'src/product/product.service';
import { DiscountCardService } from 'src/discount-card/discount-card.service';
import { RateLimiterService } from './rate-Limiter.service';
import { discountType } from 'src/Enums/discount-type';

@Injectable()
export class CouponAttemptsService {
    constructor(
        @InjectRepository(CouponAttempts) private repo: Repository<CouponAttempts>,
        private userService: UserService,
        private productService: ProductService,
        private cardService: DiscountCardService,
        private rateLimiter: RateLimiterService
    ) { }

    async couponRequest(ApplyCoupon) {
        const userId = ApplyCoupon.userId;

        this.rateLimiter.checkLimit(userId);

        const user = await this.userService.getUserById(userId);
        if (!user) {
            throw new NotFoundException('User not found!');
        }

        const productId = ApplyCoupon.productId;
        const product = await this.productService.getProductById(productId);
        if (!product) {
            throw new NotFoundException('Product not found!');
        }

        const code = ApplyCoupon.couponCode;
        const realCode = await this.cardService.getCode(code);
        if (!realCode) {
            this.rateLimiter.incrementFailure(userId);
            throw new NotFoundException('Invalid coupon code');
        }

        const createdAt = realCode.createdAt;
        const expiresAt = createdAt.getTime() + realCode.expirationMinutes * 60 * 1000;
        const isExpired = Date.now() >= expiresAt;

        if (isExpired) {
            this.rateLimiter.incrementFailure(userId);
            await this.logFailedAttempt(user, product, realCode, 'Coupon expired');
            throw new BadRequestException('Coupon has expired');
        }

        const price = product.price;
        const value = realCode.discountValue;
        const typeOfDiscount = realCode.discountType;

        const finalPrice = this.applyDiscount(price, value, typeOfDiscount);

        if (finalPrice < 0) {
            this.rateLimiter.incrementFailure(userId);
            await this.logFailedAttempt(user, product, realCode, 'Invalid discount amount');
            throw new BadRequestException('Discount cannot exceed product price');
        }

        this.rateLimiter.resetUser(userId);

        return {
            status: 'success',
            data: {
                discountAmount: price - finalPrice,
                priceBeforeDiscount: price,
                priceAfterDiscount: finalPrice
            }
        };
    }

    private applyDiscount(price: number, value: number, type: discountType): number {
        return type === discountType.Flat
            ? price - value
            : price - (price * value / 100);
    }

    private async logFailedAttempt(user: Users, product: Products, coupon: DiscountCards, reason: string): Promise<void> {
        const failedAttempt = this.repo.create({
            user: user,
            product: product,
            discountCard: coupon,
            failedReason: reason
        });
        await this.repo.save(failedAttempt);
    }

}