import { Barber, Booking, Service, SalonSettings } from '@barberbot/db';
import { SLOT_BLOCKING_STATUSES } from '@barberbot/constants';
import { getDayOfWeek, timeToMinutes, minutesToTime, timeRangesOverlap } from '@barberbot/utils';
import type { TimeSlot } from '@barberbot/types';
import { AppError } from '../middleware/error.middleware';

export async function getAvailableSlots(
  salonId: string,
  barberId: string,
  date: string,
  serviceId: string,
): Promise<TimeSlot[]> {
  const [barber, service, settings] = await Promise.all([
    Barber.findOne({ _id: barberId, salonId, isActive: true }),
    Service.findOne({ _id: serviceId, salonId, isActive: true }),
    SalonSettings.findOne({ salonId }),
  ]);

  if (!barber) throw new AppError('Barber not found or inactive', 404);
  if (!service) throw new AppError('Service not found or inactive', 404);

  const slotInterval = settings?.slotIntervalMinutes ?? 30;
  const leadTimeMinutes = settings?.bookingLeadTimeMinutes ?? 60;
  const maxAdvanceDays = settings?.maxAdvanceBookingDays ?? 14;

  // Check date is within allowed range
  const requestedDate = new Date(date + 'T00:00:00+05:00');
  const now = new Date();
  const maxDate = new Date(now);
  maxDate.setDate(maxDate.getDate() + maxAdvanceDays);

  if (requestedDate > maxDate) {
    throw new AppError(`Cannot book more than ${maxAdvanceDays} days in advance`, 400);
  }

  // Get barber's schedule for that day
  const dayOfWeek = getDayOfWeek(requestedDate);
  const daySchedule = barber.workingHours[dayOfWeek];

  if (daySchedule.isOff) return [];

  const openMin = timeToMinutes(daySchedule.open);
  const closeMin = timeToMinutes(daySchedule.close);
  const duration = service.durationMinutes;

  // Generate all candidate slots
  const candidates: TimeSlot[] = [];
  for (let start = openMin; start + duration <= closeMin; start += slotInterval) {
    candidates.push({
      start: minutesToTime(start),
      end: minutesToTime(start + duration),
      available: true,
    });
  }

  // Remove slots overlapping barber's break
  const filtered = candidates.filter((slot) => {
    if (!barber.breakTime) return true;
    const breakStart = timeToMinutes(barber.breakTime.start);
    const breakEnd = timeToMinutes(barber.breakTime.end);
    const slotStart = timeToMinutes(slot.start);
    const slotEnd = timeToMinutes(slot.end);
    return !timeRangesOverlap(slotStart, slotEnd, breakStart, breakEnd);
  });

  // Get existing bookings that block slots
  const existingBookings = await Booking.find({
    salonId,
    barberId,
    date,
    status: { $in: SLOT_BLOCKING_STATUSES },
  }).select('startTime endTime');

  // Remove conflicting slots
  const available = filtered.filter((slot) => {
    const slotStart = timeToMinutes(slot.start);
    const slotEnd = timeToMinutes(slot.end);

    return !existingBookings.some((booking) => {
      const bookingStart = timeToMinutes(booking.startTime);
      const bookingEnd = timeToMinutes(booking.endTime);
      return timeRangesOverlap(slotStart, slotEnd, bookingStart, bookingEnd);
    });
  });

  // If date is today, remove past slots
  const todayStr = now.toISOString().split('T')[0];
  if (date === todayStr) {
    const nowMinutes =
      now.getUTCHours() * 60 + now.getUTCMinutes() + 5 * 60; // UTC+5 for Tashkent
    const minSlotTime = nowMinutes + leadTimeMinutes;

    return available.filter((slot) => timeToMinutes(slot.start) >= minSlotTime);
  }

  return available;
}
