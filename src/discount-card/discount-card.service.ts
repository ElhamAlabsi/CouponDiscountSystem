import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DiscountCards } from 'src/Entities';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class DiscountCardService {

    constructor(@InjectRepository(DiscountCards) private repo: Repository<DiscountCards>) { }

    createDiscountCard(DiscountCardDto) {
        const discount = this.repo.create(DiscountCardDto);
        return this.repo.save(discount);
    }

    async getAllDiscountCard() {
        return await this.repo.find();
    }

    getDiscountCardById(id: number) {
        return this.repo.findOneBy({ id });
    }

    async deleteDiscountCard(id: number) {
        const discount = await this.repo.findOneBy({ id });
        if (!discount) {
            throw new NotFoundException('discount not Found !!')
        }
        return this.repo.delete(discount);
    }

    async updateDiscountCard(id: number, req: Partial<DiscountCards>) {
        const discount = await this.repo.findOneBy({ id });
        if (!discount) {
            throw new NotFoundException('discount not Found !!')
        }
        Object.assign(discount, req);
        return this.repo.save(discount);
    }


    async getCode(code: string) {
        return await this.repo.findOne({ where: { code } });
    }

}
