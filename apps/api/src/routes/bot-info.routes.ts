import { Router } from 'express';
import { getBotInfo, updateQrText } from '../controllers/bot-info.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateSalonAccess } from '../middleware/salon.middleware';

export const botInfoRouter = Router({ mergeParams: true });

botInfoRouter.use(authenticate);
botInfoRouter.use(validateSalonAccess);

botInfoRouter.get('/', getBotInfo);
botInfoRouter.put('/qr-text', updateQrText);
