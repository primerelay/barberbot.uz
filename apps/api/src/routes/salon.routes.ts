import { Router } from 'express';
import {
  listSalons,
  getSalon,
  getSalonBySlug,
  createSalon,
  updateSalon,
  toggleSalonStatus,
} from '../controllers/salon.controller';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { validateBody } from '../middleware/validate.middleware';
import { createSalonSchema, updateSalonSchema } from '@barberbot/validators';

export const salonRouter = Router();

// Public: resolve salon by slug (used by bots)
salonRouter.get('/slug/:slug', getSalonBySlug);

// Protected
salonRouter.get('/', authenticate, requireRole('superadmin'), listSalons);
salonRouter.get('/:id', authenticate, getSalon);
salonRouter.post('/', authenticate, requireRole('superadmin'), validateBody(createSalonSchema), createSalon);
salonRouter.put('/:id', authenticate, requireRole('superadmin'), validateBody(updateSalonSchema), updateSalon);
salonRouter.patch('/:id/status', authenticate, requireRole('superadmin'), toggleSalonStatus);
