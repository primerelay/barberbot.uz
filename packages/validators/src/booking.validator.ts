import { z } from 'zod';
import { objectIdSchema } from './common.validator';
import { NOTE_TYPES } from '@barberbot/constants';

export const createBookingSchema = z.object({
  clientId: objectIdSchema,
  barberId: objectIdSchema,
  serviceId: objectIdSchema,
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, 'Time must be HH:mm'),
});

export const reviewScreenshotSchema = z.object({
  action: z.enum(['approve', 'reject']),
  rejectionReason: z.string().max(500).optional(),
});

export const updateBookingStatusSchema = z.object({
  status: z.enum(['completed', 'no_show', 'cancelled']),
  cancellationReason: z.string().max(500).optional(),
});

export const slotQuerySchema = z.object({
  barberId: objectIdSchema,
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  serviceId: objectIdSchema,
});

const noteTypeEnum = z.enum(NOTE_TYPES as [string, ...string[]]);

export const createNoteSchema = z.object({
  type: noteTypeEnum,
  text: z.string().min(1).max(500),
});
