import type { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { Admin } from '@barberbot/db';
import { generateToken } from '../middleware/auth.middleware';
import { AppError } from '../middleware/error.middleware';

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { login: loginInput, password } = req.body;

    const isEmail = loginInput.includes('@');
    const query = isEmail ? { email: loginInput } : { phone: loginInput };
    const admin = await Admin.findOne({ ...query, isActive: true });
    if (!admin) {
      return next(new AppError('Email/telefon yoki parol noto\'g\'ri', 401));
    }

    const validPassword = await bcrypt.compare(password, admin.passwordHash);
    if (!validPassword) {
      return next(new AppError('Email/telefon yoki parol noto\'g\'ri', 401));
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = generateToken({
      adminId: admin._id.toString(),
      salonId: admin.salonId?.toString() ?? null,
      role: admin.role,
    });

    res.json({
      success: true,
      data: {
        token,
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
          salonId: admin.salonId,
        },
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req: Request, res: Response, next: NextFunction) {
  try {
    const admin = await Admin.findById(req.auth!.adminId).select('-passwordHash');
    if (!admin) {
      return next(new AppError('Admin not found', 404));
    }

    res.json({ success: true, data: admin });
  } catch (err) {
    next(err);
  }
}

export async function changePassword(req: Request, res: Response, next: NextFunction) {
  try {
    const { currentPassword, newPassword } = req.body;

    const admin = await Admin.findById(req.auth!.adminId);
    if (!admin) {
      return next(new AppError('Admin not found', 404));
    }

    const valid = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!valid) {
      return next(new AppError('Current password is incorrect', 400));
    }

    admin.passwordHash = await bcrypt.hash(newPassword, 12);
    await admin.save();

    res.json({ success: true, message: 'Password changed successfully' });
  } catch (err) {
    next(err);
  }
}
