import type { Request, Response, NextFunction } from 'express';
import { ClientNote } from '@barberbot/db';
import { AppError } from '../middleware/error.middleware';

export async function listNotes(req: Request, res: Response, next: NextFunction) {
  try {
    const notes = await ClientNote.find({
      salonId: req.params.salonId,
      clientId: req.params.clientId,
    })
      .populate('adminId', 'name')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: notes });
  } catch (err) {
    next(err);
  }
}

export async function createNote(req: Request, res: Response, next: NextFunction) {
  try {
    const note = await ClientNote.create({
      salonId: req.params.salonId,
      clientId: req.params.clientId,
      adminId: req.auth!.adminId,
      type: req.body.type,
      text: req.body.text,
    });

    res.status(201).json({ success: true, data: note });
  } catch (err) {
    next(err);
  }
}

export async function deleteNote(req: Request, res: Response, next: NextFunction) {
  try {
    const note = await ClientNote.findOneAndDelete({
      _id: req.params.id,
      salonId: req.params.salonId,
    });
    if (!note) return next(new AppError('Note not found', 404));
    res.json({ success: true, message: 'Note deleted' });
  } catch (err) {
    next(err);
  }
}
