import { Schema, model } from 'mongoose';
import type { IClientNote } from '@barberbot/types';

const clientNoteSchema = new Schema(
  {
    salonId: { type: Schema.Types.ObjectId, ref: 'Salon', required: true },
    clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true },
    adminId: { type: Schema.Types.ObjectId, ref: 'Admin', required: true },
    type: {
      type: String,
      enum: ['returning', 'vip', 'debtor', 'frequent_canceller', 'custom'],
      required: true,
    },
    text: { type: String, required: true },
  },
  { timestamps: true },
);

clientNoteSchema.index({ salonId: 1, clientId: 1 });

export const ClientNote = model<IClientNote>('ClientNote', clientNoteSchema);
