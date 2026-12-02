import { Inject, Injectable } from '@nestjs/common';
import { Product, CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';
import { ProductRepository } from '../../domain/repositories/product.repository';

// Extrae un mensaje legible de un error desconocido sin asumir su forma.
function describeError(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
}

// Servicio base de producto: orquesta las operaciones CRUD delegando la persistencia
// en el repositorio inyectado. Las validaciones de entrada viven aquí, no en el controlador.
@Injectable()
export abstract class ProductService {
    protected constructor(
        @Inject('ProductRepository') protected readonly productRepository: ProductRepository,
    ) {}

    async createProduct(productData: CreateProductDto): Promise<Product> {
        const product = new Product(
            0,
            productData.name,
            productData.description,
            productData.price,
            productData.stock
        );

        try {
            return await this.productRepository.create(product);
        } catch (error: unknown) {
            throw new Error(`Failed to create product: ${describeError(error)}`);
        }
    }

    async getProduct(id: number): Promise<Product> {
        if (id <= 0) {
            throw new Error('Invalid product ID');
        }

        try {
            const product = await this.productRepository.findById(id);
            if (!product) {
                throw new Error('Product not found');
            }
            return product;
        } catch (error: unknown) {
            throw new Error(`Failed to retrieve product: ${describeError(error)}`);
        }
    }

    async updateProduct(id: number, updateData: UpdateProductDto): Promise<Product> {
        if (id <= 0) {
            throw new Error('Invalid product ID');
        }

        try {
            const existingProduct = await this.productRepository.findById(id);
            if (!existingProduct) {
                throw new Error('Product not found');
            }

            const updatedProduct = new Product(
                existingProduct.id,
                updateData.name !== undefined ? updateData.name : existingProduct.name,
                updateData.description !== undefined ? updateData.description : existingProduct.description,
                updateData.price !== undefined ? updateData.price : existingProduct.price,
                updateData.stock !== undefined ? updateData.stock : existingProduct.stock
            );

            return await this.productRepository.update(updatedProduct);
        } catch (error: unknown) {
            throw new Error(`Failed to update product: ${describeError(error)}`);
        }
    }

    async deleteProduct(id: number): Promise<void> {
        if (id <= 0) {
            throw new Error('Invalid product ID');
        }

        try {
            const existingProduct = await this.productRepository.findById(id);
            if (!existingProduct) {
                throw new Error('Product not found');
            }

            await this.productRepository.delete(id);
        } catch (error: unknown) {
            throw new Error(`Failed to delete product: ${describeError(error)}`);
        }
    }
}