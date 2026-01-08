import { Controller } from '@nestjs/common';
import { ProductService } from './product.service';
import { Post, Get, Delete, Patch, Body, Param } from '@nestjs/common';
import { ProductDto } from 'src/DTOs/product.dto';

@Controller('product')
export class ProductController {

    constructor(private service: ProductService) { }

    @Post()
    createProduct(@Body() body: ProductDto) {
        return this.service.createProduct(body);
    }

    @Get()
    getAllProduct() {
        return this.service.getAllProduct();
    }

    @Get('/:id')
    getProductById(@Param('id') id: string) {
        return this.service.getProductById(parseInt(id));
    }

    @Delete('/:id')
    deleteProduct(@Param('id') id: string) {
        return this.service.deleteProductById(parseInt(id));
    }

    @Patch('/:id')
    updateProduct(@Param('id') id: string, @Body() body: ProductDto) {
        return this.service.updateProduct(parseInt(id), body);
    }

}
