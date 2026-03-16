import { z } from 'zod';

export const loginSchema = z.object({
  login: z.string().min(1, 'Email yoki telefon raqam kiriting'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(6, 'Password must be at least 6 characters'),
});
