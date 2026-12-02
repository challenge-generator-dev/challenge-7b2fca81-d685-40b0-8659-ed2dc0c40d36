// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Product } from '../../domain/models/product.model';
import { ProductRepository } from '../../domain/repositories/product.repository';

/**
 * Adaptador de salida para MySQL. Implementa el puerto ProductRepository definido en el dominio.
 * La logica de orquestacion (validaciones, reglas de negocio) vive en los servicios de aplicacion;
 * este adaptador solo traduce operaciones de dominio a SQL parametrizado.
 */
@Injectable()
export class ProductMySQLRepository implements ProductRepository {
    constructor(private readonly dataSource: DataSource) {}

    async create(product: Product): Promise<Product> {
      throw new Error('TODO(reto): create');
    }

    async findById(id: number): Promise<Product | null> {
      throw new Error('TODO(reto): findById');
    }

    async update(product: Product): Promise<Product> {
      throw new Error('TODO(reto): update');
    }

    async delete(id: number): Promise<void> {
        const query = `DELETE FROM products WHERE id = ?`;
        await this.dataSource.query(query, [id]);
    }
}