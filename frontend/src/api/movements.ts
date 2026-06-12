import api from './client';
import type { Movement } from '../types';

export const getMovements = () => api.get<Movement[]>('/movements');
export const getMovementsByProduct = (productId: number) => api.get<Movement[]>(`/movements/product/${productId}`);
export const createMovement = (data: Omit<Movement, 'id'>) => api.post<Movement>('/movements', data);