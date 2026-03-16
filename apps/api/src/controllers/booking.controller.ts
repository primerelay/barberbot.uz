import type { Request, Response, NextFunction } from 'express';
import { Booking } from '@barberbot/db';
import { createBooking, transitionBookingStatus } from '../services/booking.service';
import { getAvailableSlots } from '../services/slot.service';
import { uploadBuffer } from '../services/upload.service';
import { AppError } from '../middleware/error.middleware';

export async function listBookings(req: Request, res: Response, next: NextFunction) {
  try {
    const { salonId } = req.params;
    const { status, date, barberId } = req.query;

    const filter: Record<string, unknown> = { salonId };
    if (status) filter.status = status;
    if (date) filter.date = date;
    if (barberId) filter.barberId = barberId;

    const bookings = await Booking.find(filter)
      .populate('clientId', 'firstName lastName phone')
      .populate('barberId', 'name')
      .populate('serviceId', 'name price durationMinutes')
      .sort({ startDateTime: -1 });

    res.json({ success: true, data: bookings });
  } catch (err) {
    next(err);
  }
}

export async function getBooking(req: Request, res: Response, next: NextFunction) {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, salonId: req.params.salonId })
      .populate('clientId', 'firstName lastName phone telegramId')
      .populate('barberId', 'name phone')
      .populate('serviceId', 'name price durationMinutes category');

    if (!booking) return next(new AppError('Booking not found', 404));
    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
}

export async function createNewBooking(req: Request, res: Response, next: NextFunction) {
  try {
    const { salonId } = req.params;
    const { barberId, serviceId, date, startTime } = req.body;

    // clientId comes from body (for bot-created bookings) or could be passed differently
    const clientId = req.body.clientId;
    if (!clientId) return next(new AppError('Client ID is required', 400));

    const booking = await createBooking({
      salonId,
      clientId,
      barberId,
      serviceId,
      date,
      startTime,
    });

    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
}

export async function uploadScreenshot(req: Request, res: Response, next: NextFunction) {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, salonId: req.params.salonId });
    if (!booking) return next(new AppError('Booking not found', 404));

    if (booking.status !== 'pending_screenshot' && booking.status !== 'rejected') {
      return next(new AppError('Screenshot upload not allowed in current status', 400));
    }

    if (!req.file) return next(new AppError('No file uploaded', 400));

    const url = await uploadBuffer(req.file.buffer, 'barberbot/screenshots');

    booking.screenshotUrl = url;
    booking.screenshotUploadedAt = new Date();
    booking.status = 'pending_review';
    await booking.save();

    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
}

export async function reviewScreenshot(req: Request, res: Response, next: NextFunction) {
  try {
    const { action, rejectionReason } = req.body;
    const newStatus = action === 'approve' ? 'confirmed' : 'rejected';

    const booking = await transitionBookingStatus(
      req.params.id,
      req.params.salonId,
      newStatus as any,
      {
        adminId: req.auth!.adminId,
        rejectionReason,
      },
    );

    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
}

export async function updateBookingStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const { status, cancellationReason } = req.body;

    const booking = await transitionBookingStatus(
      req.params.id,
      req.params.salonId,
      status,
      {
        cancelledBy: 'admin',
        cancellationReason,
        adminId: req.auth?.adminId,
      },
    );

    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
}

export async function getSlots(req: Request, res: Response, next: NextFunction) {
  try {
    const { salonId } = req.params;
    const { barberId, date, serviceId } = req.query as Record<string, string>;

    const slots = await getAvailableSlots(salonId, barberId, date, serviceId);

    res.json({ success: true, data: slots });
  } catch (err) {
    next(err);
  }
}
