import { Router } from 'express';
import {
  listBarbers,
  getBarber,
  createBarber,
  updateBarber,
  toggleBarberStatus,
} from '../controllers/barber.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateSalonAccess } from '../middleware/salon.middleware';
import { validateBody } from '../middleware/validate.middleware';
import { createBarberSchema, updateBarberSchema } from '@barberbot/validators';

export const barberRouter = Router({ mergeParams: true });

// Public: list active barbers (used by client bot)
barberRouter.get('/', listBarbers);

// Protected
barberRouter.use(authenticate);
barberRouter.use(validateSalonAccess);

barberRouter.get('/:id', getBarber);
barberRouter.post('/', validateBody(createBarberSchema), createBarber);
barberRouter.put('/:id', validateBody(updateBarberSchema), updateBarber);
barberRouter.patch('/:id/status', toggleBarberStatus);
