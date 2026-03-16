import type { Request, Response, NextFunction } from 'express';
import { Salon, SalonSettings } from '@barberbot/db';
import { AppError } from '../middleware/error.middleware';

export async function listSalons(req: Request, res: Response, next: NextFunction) {
  try {
    const salons = await Salon.find().sort({ createdAt: -1 });
    res.json({ success: true, data: salons });
  } catch (err) {
    next(err);
  }
}

export async function getSalon(req: Request, res: Response, next: NextFunction) {
  try {
    const salon = await Salon.findById(req.params.id);
    if (!salon) return next(new AppError('Salon not found', 404));
    res.json({ success: true, data: salon });
  } catch (err) {
    next(err);
  }
}

export async function getSalonBySlug(req: Request, res: Response, next: NextFunction) {
  try {
    const salon = await Salon.findOne({ slug: req.params.slug });
    if (!salon) return next(new AppError('Salon not found', 404));
    res.json({ success: true, data: salon });
  } catch (err) {
    next(err);
  }
}

export async function createSalon(req: Request, res: Response, next: NextFunction) {
  try {
    const existing = await Salon.findOne({ slug: req.body.slug });
    if (existing) return next(new AppError('Salon with this slug already exists', 409));

    const salon = await Salon.create(req.body);

    // Create default settings for the salon
    await SalonSettings.create({ salonId: salon._id });

    res.status(201).json({ success: true, data: salon });
  } catch (err) {
    next(err);
  }
}

export async function updateSalon(req: Request, res: Response, next: NextFunction) {
  try {
    const salon = await Salon.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!salon) return next(new AppError('Salon not found', 404));
    res.json({ success: true, data: salon });
  } catch (err) {
    next(err);
  }
}

export async function toggleSalonStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const salon = await Salon.findById(req.params.id);
    if (!salon) return next(new AppError('Salon not found', 404));

    salon.isActive = !salon.isActive;
    await salon.save();

    res.json({ success: true, data: salon });
  } catch (err) {
    next(err);
  }
}
