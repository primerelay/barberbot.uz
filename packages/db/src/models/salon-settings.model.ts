import { Schema, model } from 'mongoose';
import type { ISalonSettings } from '@barberbot/types';

const salonSettingsSchema = new Schema(
  {
    salonId: { type: Schema.Types.ObjectId, ref: 'Salon', required: true, unique: true },
    bookingLeadTimeMinutes: { type: Number, default: 60 },
    maxAdvanceBookingDays: { type: Number, default: 14 },
    screenshotExpiryMinutes: { type: Number, default: 30 },
    slotIntervalMinutes: { type: Number, default: 30 },
    autoConfirm: { type: Boolean, default: false },
    welcomeMessage: { type: String, default: '' },
    qrCustomText: { type: String, default: '' },
    notifyAdminOnBooking: { type: Boolean, default: true },
    notifyAdminOnScreenshot: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const SalonSettings = model<ISalonSettings>('SalonSettings', salonSettingsSchema);
