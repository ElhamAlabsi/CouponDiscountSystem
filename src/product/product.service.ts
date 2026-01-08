import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Products } from 'src/Entities';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class ProductService {
    constructor(@InjectRepository(Products) private repo: Repository<Products>) { }

    createProduct(ProductDto) {
        const product = this.repo.create(ProductDto);
        return this.repo.save(product);
    }

    getProductById(id: number) {
        return this.repo.findOneBy({ id });
    }

    async getAllProduct() {
        return await this.repo.find();
    }

    async deleteProductById(id: number) {
        const product = await this.repo.findOneBy({ id });
        if (!product) {
            throw new NotFoundException('Product Not Found !')
        }

        return this, this.repo.delete(product)
    }

    async updateProduct(id: number, req: Partial<Products>) {
        const product = await this.repo.findOneBy({ id });
        if (!product) {
            throw new NotFoundException('Product Not Found !')
        }
        Object.assign(product, req)
        return this.repo.save(product);
    }

}
