import { Product } from '../models/product.model';

export interface ProductRepository {
    create(product: Product): Promise<Product>;
    findById(id: number): Promise<Product | null>;
    update(product: Product): Promise<Product>;
    delete(id: number): Promise<void>;
}