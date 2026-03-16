export type ServiceCategory = 'haircut' | 'beard' | 'styling' | 'combo' | 'other';

export interface IService {
  _id: string;
  salonId: string;
  name: string;
  nameRu: string;
  description: string;
  price: number;
  durationMinutes: number;
  category: ServiceCategory;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateServiceDto {
  name: string;
  nameRu?: string;
  description?: string;
  price: number;
  durationMinutes: number;
  category: ServiceCategory;
}

export interface UpdateServiceDto {
  name?: string;
  nameRu?: string;
  description?: string;
  price?: number;
  durationMinutes?: number;
  category?: ServiceCategory;
  isActive?: boolean;
  sortOrder?: number;
}
