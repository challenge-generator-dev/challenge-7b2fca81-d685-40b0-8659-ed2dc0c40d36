// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { Product } from '../../domain/models/product.model';
import { CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';
import { ProductMySQLRepository } from '../../infrastructure/repositories/product-mysql.repository';

@Injectable()
export class ProductMySQLService {
  constructor(private readonly productRepository: ProductMySQLRepository) {}

  async create(productData: CreateProductDto): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async findById(id: number): Promise<Product> {
    throw new Error('TODO(reto): findById');
  }

  async update(id: number, updateData: UpdateProductDto): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: number): Promise<void> {
    throw new Error('TODO(reto): delete');
  }
}