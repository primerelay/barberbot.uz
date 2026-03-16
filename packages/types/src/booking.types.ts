export type BookingStatus =
  | 'pending_screenshot'
  | 'pending_review'
  | 'confirmed'
  | 'completed'
  | 'cancelled'
  | 'no_show'
  | 'rejected'
  | 'expired';

export type CancelledBy = 'client' | 'admin';

export interface IBooking {
  _id: string;
  salonId: string;
  clientId: string;
  barberId: string;
  serviceId: string;
  date: string; // "2026-03-20"
  startTime: string; // "14:00"
  endTime: string; // "14:30"
  startDateTime: Date;
  endDateTime: Date;
  price: number;
  status: BookingStatus;
  screenshotUrl: string;
  screenshotUploadedAt: Date | null;
  screenshotReviewedAt: Date | null;
  screenshotReviewedBy: string | null;
  rejectionReason: string;
  cancelledAt: Date | null;
  cancelledBy: CancelledBy | null;
  cancellationReason: string;
  completedAt: Date | null;
  noShowMarkedAt: Date | null;
  isRepeatBooking: boolean;
  originalBookingId: string | null;
  reminderSent24h: boolean;
  reminderSent1h: boolean;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateBookingDto {
  barberId: string;
  serviceId: string;
  date: string;
  startTime: string;
}

export interface SlotQuery {
  barberId: string;
  date: string;
  serviceId: string;
}

export interface TimeSlot {
  start: string; // "14:00"
  end: string; // "14:30"
  available: boolean;
}

export type NoteType = 'returning' | 'vip' | 'debtor' | 'frequent_canceller' | 'custom';

export interface IClientNote {
  _id: string;
  salonId: string;
  clientId: string;
  adminId: string;
  type: NoteType;
  text: string;
  createdAt: Date;
}

export interface CreateNoteDto {
  type: NoteType;
  text: string;
}

export interface IReminderLog {
  _id: string;
  bookingId: string;
  type: '24h' | '1h';
  sentAt: Date;
  success: boolean;
  errorMessage: string;
  retryCount: number;
  createdAt: Date;
}

export interface ISalonSettings {
  _id: string;
  salonId: string;
  bookingLeadTimeMinutes: number;
  maxAdvanceBookingDays: number;
  screenshotExpiryMinutes: number;
  slotIntervalMinutes: number;
  autoConfirm: boolean;
  welcomeMessage: string;
  qrCustomText: string;
  notifyAdminOnBooking: boolean;
  notifyAdminOnScreenshot: boolean;
  createdAt: Date;
  updatedAt: Date;
}
