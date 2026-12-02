// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Controller, Post, Get, Put, Delete, Body, Param, Res, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { ProductMySQLService } from '../../application/services/product-mysql.service';
import { CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';

@Controller('api/mysql/products')
export class ProductMySQLController {
  constructor(private readonly productService: ProductMySQLService) {}

  @Post()
  async create(@Body() createProductDto: CreateProductDto, @Res() res: Response): Promise<void> {
    throw new Error('TODO(reto): Post');
  }

  @Get(':id')
  async findById(@Param('id') id: string, @Res() res: Response): Promise<void> {
    throw new Error('TODO(reto): Get');
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
    @Res() res: Response
  ): Promise<void> {
    throw new Error('TODO(reto): Put');
  }

  @Delete(':id')
  async delete(@Param('id') id: string, @Res() res: Response): Promise<void> {
    throw new Error('TODO(reto): Delete');
  }
}