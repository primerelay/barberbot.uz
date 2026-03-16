import type { Request, Response, NextFunction } from 'express';
import { Client } from '@barberbot/db';
import { AppError } from '../middleware/error.middleware';

export async function listClients(req: Request, res: Response, next: NextFunction) {
  try {
    const { salonId } = req.params;
    const clients = await Client.find({ registeredSalonIds: salonId }).sort({ createdAt: -1 });
    res.json({ success: true, data: clients });
  } catch (err) {
    next(err);
  }
}

export async function getClient(req: Request, res: Response, next: NextFunction) {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return next(new AppError('Client not found', 404));
    res.json({ success: true, data: client });
  } catch (err) {
    next(err);
  }
}

export async function toggleClientBlock(req: Request, res: Response, next: NextFunction) {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return next(new AppError('Client not found', 404));

    client.isBlocked = !client.isBlocked;
    await client.save();

    res.json({ success: true, data: { id: client._id, isBlocked: client.isBlocked } });
  } catch (err) {
    next(err);
  }
}
