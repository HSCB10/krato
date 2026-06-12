import api from './client';
import type { Movement } from '../types';

export interface MovementRequest {
  productId: number;
  type: Movement['type'];
  quantity: number;
  reason: string;
}

export const getMovements = () => api.get<Movement[]>('/movements');
export const getMovementsByProduct = (productId: number) => api.get<Movement[]>(`/movements/product/${productId}`);
export const createMovement = (data: MovementRequest) => api.post<Movement>('/movements', data);