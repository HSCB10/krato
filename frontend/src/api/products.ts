import api from './client';
import type { Product } from '../types';

export const getProducts = () => api.get<Product[]>('/products');
export const getProduct = (id: number) => api.get<Product>(`/products/${id}`);
export const searchProducts = (query: string) => api.get<Product[]>(`/products/search?query=${query}`);
export const getLowStock = () => api.get<Product[]>('/products/low-stock');
export const createProduct = (data: Record<string, unknown>) => api.post<Product>('/products', data);
export const updateProduct = (id: number, data: Record<string, unknown>) => api.put<Product>(`/products/${id}`, data);
export const deleteProduct = (id: number) => api.delete(`/products/${id}`);