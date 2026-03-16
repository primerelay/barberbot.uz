import type { WeeklySchedule } from './common.types';

export interface ISalon {
  _id: string;
  name: string;
  slug: string;
  botDisplayName: string;
  phone: string;
  address: string;
  district: string;
  city: string;
  description: string;
  logoUrl: string;
  workingHours: WeeklySchedule;
  timezone: string;
  isActive: boolean;
  subscriptionStatus: SalonSubscriptionStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type SalonSubscriptionStatus = 'active' | 'trial' | 'suspended';

export interface CreateSalonDto {
  name: string;
  slug: string;
  botDisplayName: string;
  phone: string;
  address?: string;
  district?: string;
  city?: string;
  description?: string;
  workingHours?: WeeklySchedule;
}

export interface UpdateSalonDto {
  name?: string;
  botDisplayName?: string;
  phone?: string;
  address?: string;
  district?: string;
  city?: string;
  description?: string;
  workingHours?: WeeklySchedule;
  logoUrl?: string;
}
