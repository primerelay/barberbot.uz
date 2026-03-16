import { z } from 'zod';
import { SERVICE_CATEGORIES } from '@barberbot/constants';

const categoryEnum = z.enum(SERVICE_CATEGORIES as [string, ...string[]]);

export const createServiceSchema = z.object({
  name: z.string().min(2).max(100),
  nameRu: z.string().max(100).optional(),
  description: z.string().max(500).optional(),
  price: z.number().int().min(0),
  durationMinutes: z.number().int().min(10).max(240),
  category: categoryEnum,
});

export const updateServiceSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  nameRu: z.string().max(100).optional(),
  description: z.string().max(500).optional(),
  price: z.number().int().min(0).optional(),
  durationMinutes: z.number().int().min(10).max(240).optional(),
  category: categoryEnum.optional(),
  isActive: z.boolean().optional(),
  sortOrder: z.number().int().min(0).optional(),
});
