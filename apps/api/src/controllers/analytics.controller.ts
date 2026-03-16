import type { Request, Response, NextFunction } from 'express';
import { getSalonOverview, getBusiestHours } from '../services/analytics.service';

export async function getOverview(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await getSalonOverview(req.params.salonId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function getBusiest(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await getBusiestHours(req.params.salonId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}
