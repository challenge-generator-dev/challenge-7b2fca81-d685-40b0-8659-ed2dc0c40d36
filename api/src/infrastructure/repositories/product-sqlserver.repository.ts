// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { Product } from '../../domain/models/product.model';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { MSSQLClient } from '../database/mssql/mssql-client';

/**
 * Adaptador de salida para SQL Server. Implementa el puerto ProductRepository del dominio
 * usando el cliente MSSQL del proyecto. Las consultas van parametrizadas con @nombre.
 */
@Injectable()
export class ProductSQLServerRepository implements ProductRepository {
    constructor(private readonly mssqlClient: MSSQLClient) {}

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
        const query = 'DELETE FROM products WHERE id = @id';
        await this.mssqlClient.executeQuery(query, { id });
    }
}