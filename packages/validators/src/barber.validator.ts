import { z } from 'zod';
import { phoneSchema, weeklyScheduleSchema, breakTimeSchema } from './common.validator';

export const createBarberSchema = z.object({
  name: z.string().min(2).max(100),
  phone: phoneSchema,
  specialties: z.array(z.string()).optional(),
  workingHours: weeklyScheduleSchema.optional(),
  breakTime: breakTimeSchema.optional(),
});

export const updateBarberSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  phone: phoneSchema.optional(),
  photoUrl: z.string().url().optional(),
  specialties: z.array(z.string()).optional(),
  workingHours: weeklyScheduleSchema.optional(),
  breakTime: breakTimeSchema.nullable().optional(),
  isActive: z.boolean().optional(),
  sortOrder: z.number().int().min(0).optional(),
});
