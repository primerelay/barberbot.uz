import { Schema, model } from 'mongoose';
import type { IAdmin } from '@barberbot/types';

const adminSchema = new Schema(
  {
    salonId: { type: Schema.Types.ObjectId, ref: 'Salon', default: null },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    telegramChatId: { type: Number, default: null },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['superadmin', 'salonadmin'],
      required: true,
    },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true },
);

adminSchema.index({ phone: 1 });
adminSchema.index({ salonId: 1, role: 1 });
adminSchema.index({ telegramChatId: 1 });

export const Admin = model<IAdmin>('Admin', adminSchema);
