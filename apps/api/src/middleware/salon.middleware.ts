import type { Request, Response, NextFunction } from 'express';
import { Salon } from '@barberbot/db';
import { AppError } from './error.middleware';

/**
 * Validate salonId param and ensure the requesting admin has access.
 * Super admin can access any salon. Salon admin can only access their own.
 */
export async function validateSalonAccess(req: Request, _res: Response, next: NextFunction) {
  try {
    const { salonId } = req.params;

    if (!salonId) {
      return next(new AppError('Salon ID is required', 400));
    }

    const salon = await Salon.findById(salonId);
    if (!salon) {
      return next(new AppError('Salon not found', 404));
    }

    // Super admin can access everything
    if (req.auth?.role === 'superadmin') {
      return next();
    }

    // Salon admin can only access their own salon
    if (req.auth?.salonId !== salonId) {
      return next(new AppError('Access denied to this salon', 403));
    }

    next();
  } catch (err) {
    next(err);
  }
}
