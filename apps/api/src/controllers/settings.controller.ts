import type { Request, Response, NextFunction } from 'express';
import { SalonSettings } from '@barberbot/db';
import { AppError } from '../middleware/error.middleware';

export async function getSettings(req: Request, res: Response, next: NextFunction) {
  try {
    let settings = await SalonSettings.findOne({ salonId: req.params.salonId });
    if (!settings) {
      settings = await SalonSettings.create({ salonId: req.params.salonId });
    }
    res.json({ success: true, data: settings });
  } catch (err) {
    next(err);
  }
}

export async function updateSettings(req: Request, res: Response, next: NextFunction) {
  try {
    const settings = await SalonSettings.findOneAndUpdate(
      { salonId: req.params.salonId },
      req.body,
      { new: true, runValidators: true, upsert: true },
    );
    res.json({ success: true, data: settings });
  } catch (err) {
    next(err);
  }
}
