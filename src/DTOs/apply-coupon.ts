import { IsString, IsNumber } from "class-validator";

export class ApplyCoupon {

    @IsNumber()
    userId: number;

    @IsNumber()
    productId: number;

    @IsString()
    couponCode: string;

}