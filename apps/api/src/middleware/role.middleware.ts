import type { Request, Response, NextFunction } from 'express';
import type { AdminRole } from '@barberbot/types';
import { AppError } from './error.middleware';

/**
 * Restrict access to specific roles.
 * Must be used AFTER authenticate middleware.
 */
export function requireRole(...roles: AdminRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.auth) {
      return next(new AppError('Authentication required', 401));
    }

    if (!roles.includes(req.auth.role)) {
      return next(new AppError('Insufficient permissions', 403));
    }

    next();
  };
}
