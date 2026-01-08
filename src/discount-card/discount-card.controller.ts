import { Controller, Query } from '@nestjs/common';
import { DiscountCardService } from './discount-card.service';
import { Get, Post, Delete, Patch, Body, Param } from '@nestjs/common';
import { DiscountCardDto } from 'src/DTOs/discount-card.dto';
import { Code } from 'typeorm';

@Controller('discount-card')
export class DiscountCardController {
    constructor(private service: DiscountCardService) { }

    @Post()
    createDiscountCard(@Body() body: DiscountCardDto) {
        return this.service.createDiscountCard(body);
    }

    @Get()
    getAllDiscounts() {
        return this.service.getAllDiscountCard();
    }


    @Delete('/:id')
    deleteDiscount(@Param('id') id: string) {
        return this.service.deleteDiscountCard(parseInt(id));
    }

    @Patch('/:id')
    updateDiscount(@Param('id') id: string, @Body() body: DiscountCardDto) {
        return this.service.updateDiscountCard(parseInt(id), body);
    }

    @Get('/code')
    getCodeByCode(@Query('code') code: string) {
        return this.service.getCode(code);
    }


    @Get('/:id')
    getDiscount(@Param('id') id: string) {
        return this.service.getDiscountCardById(parseInt(id));
    }
}
