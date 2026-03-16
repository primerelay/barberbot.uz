import { Schema, model } from 'mongoose';
import type { IBooking } from '@barberbot/types';

const bookingSchema = new Schema(
  {
    salonId: { type: Schema.Types.ObjectId, ref: 'Salon', required: true },
    clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true },
    barberId: { type: Schema.Types.ObjectId, ref: 'Barber', required: true },
    serviceId: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
    date: { type: String, required: true }, // "2026-03-20"
    startTime: { type: String, required: true }, // "14:00"
    endTime: { type: String, required: true }, // "14:30"
    startDateTime: { type: Date, required: true },
    endDateTime: { type: Date, required: true },
    price: { type: Number, required: true },
    status: {
      type: String,
      enum: [
        'pending_screenshot',
        'pending_review',
        'confirmed',
        'completed',
        'cancelled',
        'no_show',
        'rejected',
        'expired',
      ],
      default: 'pending_screenshot',
    },
    screenshotUrl: { type: String, default: '' },
    screenshotUploadedAt: { type: Date, default: null },
    screenshotReviewedAt: { type: Date, default: null },
    screenshotReviewedBy: { type: Schema.Types.ObjectId, ref: 'Admin', default: null },
    rejectionReason: { type: String, default: '' },
    cancelledAt: { type: Date, default: null },
    cancelledBy: { type: String, enum: ['client', 'admin', null], default: null },
    cancellationReason: { type: String, default: '' },
    completedAt: { type: Date, default: null },
    noShowMarkedAt: { type: Date, default: null },
    isRepeatBooking: { type: Boolean, default: false },
    originalBookingId: { type: Schema.Types.ObjectId, ref: 'Booking', default: null },
    reminderSent24h: { type: Boolean, default: false },
    reminderSent1h: { type: Boolean, default: false },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true },
);

bookingSchema.index({ salonId: 1, status: 1 });
bookingSchema.index({ salonId: 1, barberId: 1, date: 1 });
bookingSchema.index({ salonId: 1, clientId: 1 });
bookingSchema.index({ clientId: 1, status: 1 });
bookingSchema.index({ startDateTime: 1 });
bookingSchema.index({ expiresAt: 1 });
bookingSchema.index({ status: 1, reminderSent24h: 1 });
bookingSchema.index({ status: 1, reminderSent1h: 1 });

export const Booking = model<IBooking>('Booking', bookingSchema);
