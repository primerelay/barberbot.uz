import { z } from 'zod';
import { UZ_PHONE_REGEX, SLUG_REGEX } from '@barberbot/constants';

export const phoneSchema = z
  .string()
  .regex(UZ_PHONE_REGEX, 'Phone must be in format +998XXXXXXXXX');

export const slugSchema = z
  .string()
  .regex(SLUG_REGEX, 'Slug must be 3-50 chars: lowercase letters, numbers, hyphens')
  .min(3)
  .max(50);

export const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID format');

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const dayScheduleSchema = z.object({
  open: z.string().regex(/^\d{2}:\d{2}$/),
  close: z.string().regex(/^\d{2}:\d{2}$/),
  isOff: z.boolean(),
});

export const weeklyScheduleSchema = z.object({
  monday: dayScheduleSchema,
  tuesday: dayScheduleSchema,
  wednesday: dayScheduleSchema,
  thursday: dayScheduleSchema,
  friday: dayScheduleSchema,
  saturday: dayScheduleSchema,
  sunday: dayScheduleSchema,
});

export const breakTimeSchema = z.object({
  start: z.string().regex(/^\d{2}:\d{2}$/),
  end: z.string().regex(/^\d{2}:\d{2}$/),
});
