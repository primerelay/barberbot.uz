import type { Request, Response, NextFunction } from 'express';
import { Salon, SalonSettings } from '@barberbot/db';
import { config } from '@barberbot/config';
import { AppError } from '../middleware/error.middleware';

export async function getBotInfo(req: Request, res: Response, next: NextFunction) {
  try {
    const salon = await Salon.findById(req.params.salonId);
    if (!salon) {
      return next(new AppError('Salon not found', 404));
    }

    let settings = await SalonSettings.findOne({ salonId: req.params.salonId });
    if (!settings) {
      settings = await SalonSettings.create({ salonId: req.params.salonId });
    }

    const clientBotUsername = config.clientBotUsername;
    const clientBotLink = `https://t.me/${clientBotUsername}?start=${salon.slug}`;

    res.json({
      success: true,
      data: {
        clientBotLink,
        clientBotUsername,
        salonSlug: salon.slug,
        salonName: salon.name,
        botDisplayName: salon.botDisplayName,
        qrCustomText: settings.qrCustomText,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function updateQrText(req: Request, res: Response, next: NextFunction) {
  try {
    const { qrCustomText } = req.body;

    const settings = await SalonSettings.findOneAndUpdate(
      { salonId: req.params.salonId },
      { qrCustomText: qrCustomText ?? '' },
      { new: true, runValidators: true, upsert: true },
    );

    res.json({ success: true, data: { qrCustomText: settings.qrCustomText } });
  } catch (err) {
    next(err);
  }
}
