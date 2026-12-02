import axios from 'axios';
import type { Product, CreateProductDto, UpdateProductDto } from '../models/product.model';

const API_BASE_URL = 'http://localhost:3000';

const mysqlClient = axios.create({
  baseURL: `${API_BASE_URL}/api/mysql`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const sqlServerClient = axios.create({
  baseURL: `${API_BASE_URL}/api/sqlserver`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productService = {
  createProductMySQL: async (data: CreateProductDto): Promise<Product> => {
    const response = await mysqlClient.post<Product>('/products', data);
    return response.data;
  },

  getProductMySQL: async (id: number): Promise<Product> => {
    const response = await mysqlClient.get<Product>(`/products/${id}`);
    return response.data;
  },

  updateProductMySQL: async (id: number, data: UpdateProductDto): Promise<Product> => {
    const response = await mysqlClient.put<Product>(`/products/${id}`, data);
    return response.data;
  },

  deleteProductMySQL: async (id: number): Promise<void> => {
    await mysqlClient.delete(`/products/${id}`);
  },

  createProductSQLServer: async (data: CreateProductDto): Promise<Product> => {
    const response = await sqlServerClient.post<Product>('/products', data);
    return response.data;
  },

  getProductSQLServer: async (id: number): Promise<Product> => {
    const response = await sqlServerClient.get<Product>(`/products/${id}`);
    return response.data;
  },

  updateProductSQLServer: async (id: number, data: UpdateProductDto): Promise<Product> => {
    const response = await sqlServerClient.put<Product>(`/products/${id}`, data);
    return response.data;
  },

  deleteProductSQLServer: async (id: number): Promise<void> => {
    await sqlServerClient.delete(`/products/${id}`);
  },
};