import { Schema, model } from 'mongoose';
import type { ISalon } from '@barberbot/types';

const dayScheduleSchema = new Schema(
  {
    open: { type: String, default: '09:00' },
    close: { type: String, default: '19:00' },
    isOff: { type: Boolean, default: false },
  },
  { _id: false },
);

const salonSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    botDisplayName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, default: '' },
    district: { type: String, default: '' },
    city: { type: String, default: '' },
    description: { type: String, default: '' },
    logoUrl: { type: String, default: '' },
    workingHours: {
      monday: { type: dayScheduleSchema, default: () => ({ open: '09:00', close: '19:00', isOff: false }) },
      tuesday: { type: dayScheduleSchema, default: () => ({ open: '09:00', close: '19:00', isOff: false }) },
      wednesday: { type: dayScheduleSchema, default: () => ({ open: '09:00', close: '19:00', isOff: false }) },
      thursday: { type: dayScheduleSchema, default: () => ({ open: '09:00', close: '19:00', isOff: false }) },
      friday: { type: dayScheduleSchema, default: () => ({ open: '09:00', close: '19:00', isOff: false }) },
      saturday: { type: dayScheduleSchema, default: () => ({ open: '09:00', close: '17:00', isOff: false }) },
      sunday: { type: dayScheduleSchema, default: () => ({ open: '00:00', close: '00:00', isOff: true }) },
    },
    timezone: { type: String, default: 'Asia/Tashkent' },
    isActive: { type: Boolean, default: true },
    subscriptionStatus: {
      type: String,
      enum: ['active', 'trial', 'suspended'],
      default: 'trial',
    },
  },
  { timestamps: true },
);

salonSchema.index({ isActive: 1 });

export const Salon = model<ISalon>('Salon', salonSchema);
