import { Booking, Service, Barber, SalonSettings } from '@barberbot/db';
import { SLOT_BLOCKING_STATUSES, isValidTransition } from '@barberbot/constants';
import { timeToMinutes, minutesToTime, buildDateTime, timeRangesOverlap } from '@barberbot/utils';
import type { BookingStatus } from '@barberbot/types';
import { AppError } from '../middleware/error.middleware';

interface CreateBookingParams {
  salonId: string;
  clientId: string;
  barberId: string;
  serviceId: string;
  date: string;
  startTime: string;
}

export async function createBooking(params: CreateBookingParams) {
  const { salonId, clientId, barberId, serviceId, date, startTime } = params;

  // Validate barber and service
  const [barber, service, settings] = await Promise.all([
    Barber.findOne({ _id: barberId, salonId, isActive: true }),
    Service.findOne({ _id: serviceId, salonId, isActive: true }),
    SalonSettings.findOne({ salonId }),
  ]);

  if (!barber) throw new AppError('Barber not found or inactive', 404);
  if (!service) throw new AppError('Service not found or inactive', 404);

  const duration = service.durationMinutes;
  const startMin = timeToMinutes(startTime);
  const endMin = startMin + duration;
  const endTime = minutesToTime(endMin);

  // Check for conflicts atomically
  const conflict = await Booking.findOne({
    salonId,
    barberId,
    date,
    status: { $in: SLOT_BLOCKING_STATUSES },
    $expr: {
      $and: [
        { $lt: [{ $toInt: { $substr: ['$startTime', 0, 2] } }, Math.floor(endMin / 60) + 1] },
        { $gt: [{ $toInt: { $substr: ['$endTime', 0, 2] } }, Math.floor(startMin / 60) - 1] },
      ],
    },
  });

  // Double-check with minute-level precision
  if (conflict) {
    const conflictStart = timeToMinutes(conflict.startTime);
    const conflictEnd = timeToMinutes(conflict.endTime);
    if (timeRangesOverlap(startMin, endMin, conflictStart, conflictEnd)) {
      throw new AppError('This time slot is no longer available', 409);
    }
  }

  const screenshotExpiryMin = settings?.screenshotExpiryMinutes ?? 30;
  const expiresAt = new Date(Date.now() + screenshotExpiryMin * 60 * 1000);

  const booking = await Booking.create({
    salonId,
    clientId,
    barberId,
    serviceId,
    date,
    startTime,
    endTime,
    startDateTime: buildDateTime(date, startTime),
    endDateTime: buildDateTime(date, endTime),
    price: service.price,
    status: 'pending_screenshot',
    expiresAt,
  });

  return booking;
}

export async function transitionBookingStatus(
  bookingId: string,
  salonId: string,
  newStatus: BookingStatus,
  extra?: {
    cancelledBy?: 'client' | 'admin';
    cancellationReason?: string;
    adminId?: string;
    rejectionReason?: string;
  },
) {
  const booking = await Booking.findOne({ _id: bookingId, salonId });
  if (!booking) throw new AppError('Booking not found', 404);

  if (!isValidTransition(booking.status, newStatus)) {
    throw new AppError(
      `Cannot transition from '${booking.status}' to '${newStatus}'`,
      400,
    );
  }

  booking.status = newStatus;

  switch (newStatus) {
    case 'confirmed':
      booking.screenshotReviewedAt = new Date();
      if (extra?.adminId) booking.screenshotReviewedBy = extra.adminId as any;
      break;
    case 'rejected':
      booking.screenshotReviewedAt = new Date();
      if (extra?.adminId) booking.screenshotReviewedBy = extra.adminId as any;
      if (extra?.rejectionReason) booking.rejectionReason = extra.rejectionReason;
      break;
    case 'completed':
      booking.completedAt = new Date();
      break;
    case 'no_show':
      booking.noShowMarkedAt = new Date();
      break;
    case 'cancelled':
      booking.cancelledAt = new Date();
      if (extra?.cancelledBy) booking.cancelledBy = extra.cancelledBy;
      if (extra?.cancellationReason) booking.cancellationReason = extra.cancellationReason;
      break;
  }

  await booking.save();
  return booking;
}
