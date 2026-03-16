import { Router } from 'express';
import { getSettings, updateSettings } from '../controllers/settings.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateSalonAccess } from '../middleware/salon.middleware';

export const settingsRouter = Router({ mergeParams: true });

settingsRouter.use(authenticate);
settingsRouter.use(validateSalonAccess);

settingsRouter.get('/', getSettings);
settingsRouter.put('/', updateSettings);
