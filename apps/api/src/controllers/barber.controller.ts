import type { Request, Response, NextFunction } from 'express';
import { Barber } from '@barberbot/db';
import { AppError } from '../middleware/error.middleware';

export async function listBarbers(req: Request, res: Response, next: NextFunction) {
  try {
    const barbers = await Barber.find({ salonId: req.params.salonId }).sort({ sortOrder: 1 });
    res.json({ success: true, data: barbers });
  } catch (err) {
    next(err);
  }
}

export async function getBarber(req: Request, res: Response, next: NextFunction) {
  try {
    const barber = await Barber.findOne({ _id: req.params.id, salonId: req.params.salonId });
    if (!barber) return next(new AppError('Barber not found', 404));
    res.json({ success: true, data: barber });
  } catch (err) {
    next(err);
  }
}

export async function createBarber(req: Request, res: Response, next: NextFunction) {
  try {
    const barber = await Barber.create({
      ...req.body,
      salonId: req.params.salonId,
    });
    res.status(201).json({ success: true, data: barber });
  } catch (err) {
    next(err);
  }
}

export async function updateBarber(req: Request, res: Response, next: NextFunction) {
  try {
    const barber = await Barber.findOneAndUpdate(
      { _id: req.params.id, salonId: req.params.salonId },
      req.body,
      { new: true, runValidators: true },
    );
    if (!barber) return next(new AppError('Barber not found', 404));
    res.json({ success: true, data: barber });
  } catch (err) {
    next(err);
  }
}

export async function toggleBarberStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const barber = await Barber.findOne({ _id: req.params.id, salonId: req.params.salonId });
    if (!barber) return next(new AppError('Barber not found', 404));

    barber.isActive = !barber.isActive;
    await barber.save();

    res.json({ success: true, data: barber });
  } catch (err) {
    next(err);
  }
}
