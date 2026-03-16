import type { Request, Response, NextFunction } from 'express';
import { Service } from '@barberbot/db';
import { AppError } from '../middleware/error.middleware';

export async function listServices(req: Request, res: Response, next: NextFunction) {
  try {
    const services = await Service.find({ salonId: req.params.salonId }).sort({ sortOrder: 1 });
    res.json({ success: true, data: services });
  } catch (err) {
    next(err);
  }
}

export async function createService(req: Request, res: Response, next: NextFunction) {
  try {
    const service = await Service.create({
      ...req.body,
      salonId: req.params.salonId,
    });
    res.status(201).json({ success: true, data: service });
  } catch (err) {
    next(err);
  }
}

export async function updateService(req: Request, res: Response, next: NextFunction) {
  try {
    const service = await Service.findOneAndUpdate(
      { _id: req.params.id, salonId: req.params.salonId },
      req.body,
      { new: true, runValidators: true },
    );
    if (!service) return next(new AppError('Service not found', 404));
    res.json({ success: true, data: service });
  } catch (err) {
    next(err);
  }
}

export async function toggleServiceStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const service = await Service.findOne({ _id: req.params.id, salonId: req.params.salonId });
    if (!service) return next(new AppError('Service not found', 404));

    service.isActive = !service.isActive;
    await service.save();

    res.json({ success: true, data: service });
  } catch (err) {
    next(err);
  }
}
