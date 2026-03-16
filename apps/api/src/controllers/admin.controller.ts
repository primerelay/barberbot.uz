import type { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { Admin } from '@barberbot/db';
import { AppError } from '../middleware/error.middleware';

export async function listAdmins(req: Request, res: Response, next: NextFunction) {
  try {
    const filter: Record<string, unknown> = {};

    // Salon admin can only see admins from their salon
    if (req.auth?.role === 'salonadmin') {
      filter.salonId = req.auth.salonId;
    }

    const admins = await Admin.find(filter).select('-passwordHash').sort({ createdAt: -1 });
    res.json({ success: true, data: admins });
  } catch (err) {
    next(err);
  }
}

export async function createAdmin(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password, ...rest } = req.body;

    const existing = await Admin.findOne({ email });
    if (existing) return next(new AppError('Admin with this email already exists', 409));

    const passwordHash = await bcrypt.hash(password, 12);

    const admin = await Admin.create({
      ...rest,
      email,
      passwordHash,
    });

    const result = admin.toObject();
    delete (result as any).passwordHash;

    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function updateAdmin(req: Request, res: Response, next: NextFunction) {
  try {
    const { password, ...rest } = req.body;
    const update: Record<string, unknown> = { ...rest };

    if (password) {
      update.passwordHash = await bcrypt.hash(password, 12);
    }

    const admin = await Admin.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    }).select('-passwordHash');

    if (!admin) return next(new AppError('Admin not found', 404));
    res.json({ success: true, data: admin });
  } catch (err) {
    next(err);
  }
}

export async function toggleAdminStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const admin = await Admin.findById(req.params.id);
    if (!admin) return next(new AppError('Admin not found', 404));

    admin.isActive = !admin.isActive;
    await admin.save();

    res.json({ success: true, data: { id: admin._id, isActive: admin.isActive } });
  } catch (err) {
    next(err);
  }
}
