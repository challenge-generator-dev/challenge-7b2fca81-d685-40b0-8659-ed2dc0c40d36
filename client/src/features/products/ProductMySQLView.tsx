// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useState, useEffect } from 'react';
import axios from 'axios';
import type { Product, CreateProductDto, UpdateProductDto } from '../../models/product.model';

const API_BASE = 'http://localhost:3000/api/mysql/products';

interface ProductFormData {
  name: string;
  description: string;
  price: string;
  stock: string;
}

const initialFormData: ProductFormData = {
  name: '',
  description: '',
  price: '',
  stock: '',
};

export function ProductMySQLView(): JSX.Element {
  throw new Error('TODO(reto): ProductMySQLView');
}