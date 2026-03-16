import { Schema, model } from 'mongoose';
import type { IClient } from '@barberbot/types';

const clientSchema = new Schema(
  {
    telegramId: { type: Number, required: true, unique: true },
    chatId: { type: Number, required: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    district: { type: String, default: '' },
    village: { type: String, default: '' },
    registeredSalonIds: [{ type: Schema.Types.ObjectId, ref: 'Salon' }],
    favoriteBarbers: [
      {
        salonId: { type: Schema.Types.ObjectId, ref: 'Salon' },
        barberId: { type: Schema.Types.ObjectId, ref: 'Barber' },
        _id: false,
      },
    ],
    isBlocked: { type: Boolean, default: false },
    language: { type: String, enum: ['uz', 'ru'], default: 'uz' },
  },
  { timestamps: true },
);

clientSchema.index({ phone: 1 });
clientSchema.index({ registeredSalonIds: 1 });

export const Client = model<IClient>('Client', clientSchema);
