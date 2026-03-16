import { Schema, model } from 'mongoose';
import type { IService } from '@barberbot/types';

const serviceSchema = new Schema(
  {
    salonId: { type: Schema.Types.ObjectId, ref: 'Salon', required: true },
    name: { type: String, required: true, trim: true },
    nameRu: { type: String, default: '' },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    durationMinutes: { type: Number, required: true, min: 10, max: 240 },
    category: {
      type: String,
      enum: ['haircut', 'beard', 'styling', 'combo', 'other'],
      required: true,
    },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

serviceSchema.index({ salonId: 1, isActive: 1 });
serviceSchema.index({ salonId: 1, category: 1 });

export const Service = model<IService>('Service', serviceSchema);
