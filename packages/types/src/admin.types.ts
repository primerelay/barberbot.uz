export type AdminRole = 'superadmin' | 'salonadmin';

export interface IAdmin {
  _id: string;
  salonId: string | null;
  name: string;
  phone: string;
  telegramChatId: number | null;
  email: string;
  passwordHash: string;
  role: AdminRole;
  isActive: boolean;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAdminDto {
  salonId: string;
  name: string;
  phone: string;
  email: string;
  password: string;
  role: AdminRole;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthPayload {
  adminId: string;
  salonId: string | null;
  role: AdminRole;
}
