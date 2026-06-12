export interface User {
  id: number;
  name: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'EMPLEADO';
  active: boolean;
  createdAt: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  sku: string;
  price: number;
  stock: number;
  minStock: number;
  active: boolean;
  category: Category;
  createdAt: string;
  updatedAt: string;
}

export interface Movement {
  id: number;
  product: Product;
  user: User;
  type: 'ENTRADA' | 'SALIDA' | 'AJUSTE';
  quantity: number;
  stockBefore: number;
  stockAfter: number;
  reason: string;
  createdAt: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
  totalUsers: number;
  lowStockProducts: number;
  totalMovements: number;
  totalEntradas: number;
  totalSalidas: number;
}

export interface AuthResponse {
  token: string;
  name: string;
  email: string;
  role: string;
}
