import { api } from '../../../services/api';
import { Product, ProductFilter } from '../types';

export class ProductService {
  static async getProducts(filter?: ProductFilter): Promise<Product[]> {
    const params = new URLSearchParams();
    if (filter?.category) params.append('category', filter.category);
    if (filter?.minPrice) params.append('minPrice', filter.minPrice.toString());
    if (filter?.maxPrice) params.append('maxPrice', filter.maxPrice.toString());
    if (filter?.search) params.append('search', filter.search);
    
    return api.get<Product[]>(`/products?${params.toString()}`);
  }

  static async getProduct(id: string): Promise<Product> {
    return api.get<Product>(`/products/${id}`);
  }
}