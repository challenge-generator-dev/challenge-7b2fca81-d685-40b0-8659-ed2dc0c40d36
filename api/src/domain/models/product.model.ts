export class Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;

    constructor(id: number, name: string, description: string, price: number, stock: number) {
        if (price < 0) {
            throw new Error('Price cannot be negative');
        }
        if (stock < 0) {
            throw new Error('Stock cannot be negative');
        }
        if (!name || name.trim().length === 0) {
            throw new Error('Name is required');
        }

        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.stock = stock;
    }
}

export class CreateProductDto {
    name: string;
    description: string;
    price: number;
    stock: number;

    constructor(name: string, description: string, price: number, stock: number) {
        if (price < 0) {
            throw new Error('Price cannot be negative');
        }
        if (stock < 0) {
            throw new Error('Stock cannot be negative');
        }
        if (!name || name.trim().length === 0) {
            throw new Error('Name is required');
        }

        this.name = name;
        this.description = description;
        this.price = price;
        this.stock = stock;
    }
}

export class UpdateProductDto {
    name?: string;
    description?: string;
    price?: number;
    stock?: number;

    constructor(data: {
        name?: string;
        description?: string;
        price?: number;
        stock?: number;
    }) {
        if (data.price !== undefined && data.price < 0) {
            throw new Error('Price cannot be negative');
        }
        if (data.stock !== undefined && data.stock < 0) {
            throw new Error('Stock cannot be negative');
        }
        if (data.name !== undefined && (!data.name || data.name.trim().length === 0)) {
            throw new Error('Name is required');
        }

        this.name = data.name;
        this.description = data.description;
        this.price = data.price;
        this.stock = data.stock;
    }
}