import { Schema, model } from 'mongoose';
import type { IBarber } from '@barberbot/types';

const dayScheduleSchema = new Schema(
  {
    open: { type: String, default: '09:00' },
    close: { type: String, default: '19:00' },
    isOff: { type: Boolean, default: false },
  },
  { _id: false },
);

const barberSchema = new Schema(
  {
    salonId: { type: Schema.Types.ObjectId, ref: 'Salon', required: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    photoUrl: { type: String, default: '' },
    specialties: [{ type: String }],
    workingHours: {
      monday: { type: dayScheduleSchema, default: () => ({ open: '09:00', close: '19:00', isOff: false }) },
      tuesday: { type: dayScheduleSchema, default: () => ({ open: '09:00', close: '19:00', isOff: false }) },
      wednesday: { type: dayScheduleSchema, default: () => ({ open: '09:00', close: '19:00', isOff: false }) },
      thursday: { type: dayScheduleSchema, default: () => ({ open: '09:00', close: '19:00', isOff: false }) },
      friday: { type: dayScheduleSchema, default: () => ({ open: '09:00', close: '19:00', isOff: false }) },
      saturday: { type: dayScheduleSchema, default: () => ({ open: '09:00', close: '17:00', isOff: false }) },
      sunday: { type: dayScheduleSchema, default: () => ({ open: '00:00', close: '00:00', isOff: true }) },
    },
    breakTime: {
      type: new Schema({ start: String, end: String }, { _id: false }),
      default: null,
    },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

barberSchema.index({ salonId: 1, isActive: 1 });
barberSchema.index({ salonId: 1, sortOrder: 1 });

export const Barber = model<IBarber>('Barber', barberSchema);
