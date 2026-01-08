import { IsString, IsNumber, IsEnum, IsIn } from "class-validator";
import { discountType } from "src/Enums/discount-type";

export class DiscountCardDto {

    @IsString()
    code: string;

    @IsEnum(discountType, {
        message: 'Discount Type must be either flat or percentage',
    })
    discountType: discountType;

    @IsNumber()
    discountValue: number;

    @IsNumber()
    @IsIn([1, 5, 10], { message: 'Expiration must be 1, 5, or 10 minutes' })
    expirationMinutes: number;
}