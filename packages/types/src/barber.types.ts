import type { WeeklySchedule, BreakTime } from './common.types';

export interface IBarber {
  _id: string;
  salonId: string;
  name: string;
  phone: string;
  photoUrl: string;
  specialties: string[];
  workingHours: WeeklySchedule;
  breakTime: BreakTime | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateBarberDto {
  name: string;
  phone: string;
  specialties?: string[];
  workingHours?: WeeklySchedule;
  breakTime?: BreakTime;
}

export interface UpdateBarberDto {
  name?: string;
  phone?: string;
  photoUrl?: string;
  specialties?: string[];
  workingHours?: WeeklySchedule;
  breakTime?: BreakTime | null;
  isActive?: boolean;
  sortOrder?: number;
}
