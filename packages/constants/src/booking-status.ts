import type { BookingStatus } from '@barberbot/types';

export const BOOKING_STATUSES: BookingStatus[] = [
  'pending_screenshot',
  'pending_review',
  'confirmed',
  'completed',
  'cancelled',
  'no_show',
  'rejected',
  'expired',
];

/** Valid transitions: from → allowed destinations */
export const BOOKING_TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  pending_screenshot: ['pending_review', 'expired', 'cancelled'],
  pending_review: ['confirmed', 'rejected', 'cancelled'],
  confirmed: ['completed', 'no_show', 'cancelled'],
  completed: [],
  cancelled: [],
  no_show: [],
  rejected: ['pending_review'], // client re-uploads
  expired: [],
};

export function isValidTransition(from: BookingStatus, to: BookingStatus): boolean {
  return BOOKING_TRANSITIONS[from]?.includes(to) ?? false;
}

/** Statuses that "occupy" a time slot (prevent double-booking) */
export const SLOT_BLOCKING_STATUSES: BookingStatus[] = [
  'pending_screenshot',
  'pending_review',
  'confirmed',
];

/** Statuses considered "active" (shown in client's active bookings) */
export const ACTIVE_BOOKING_STATUSES: BookingStatus[] = [
  'pending_screenshot',
  'pending_review',
  'confirmed',
];

/** Statuses considered "historical" */
export const HISTORY_BOOKING_STATUSES: BookingStatus[] = [
  'completed',
  'cancelled',
  'no_show',
  'rejected',
  'expired',
];
