import { Schema, model } from 'mongoose';
import type { IReminderLog } from '@barberbot/types';

const reminderLogSchema = new Schema(
  {
    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    type: { type: String, enum: ['24h', '1h'], required: true },
    sentAt: { type: Date, default: Date.now },
    success: { type: Boolean, required: true },
    errorMessage: { type: String, default: '' },
    retryCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

reminderLogSchema.index({ bookingId: 1, type: 1 });

export const ReminderLog = model<IReminderLog>('ReminderLog', reminderLogSchema);
