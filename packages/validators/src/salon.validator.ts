import { z } from 'zod';
import { phoneSchema, slugSchema, weeklyScheduleSchema } from './common.validator';

export const createSalonSchema = z.object({
  name: z.string().min(2).max(100),
  slug: slugSchema,
  botDisplayName: z.string().min(2).max(100),
  phone: phoneSchema,
  address: z.string().max(300).optional(),
  district: z.string().max(100).optional(),
  city: z.string().max(100).optional(),
  description: z.string().max(500).optional(),
  workingHours: weeklyScheduleSchema.optional(),
});

export const updateSalonSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  botDisplayName: z.string().min(2).max(100).optional(),
  phone: phoneSchema.optional(),
  address: z.string().max(300).optional(),
  district: z.string().max(100).optional(),
  city: z.string().max(100).optional(),
  description: z.string().max(500).optional(),
  workingHours: weeklyScheduleSchema.optional(),
  logoUrl: z.string().url().optional(),
});
