import { Router } from 'express';
import {
  listServices,
  createService,
  updateService,
  toggleServiceStatus,
} from '../controllers/service.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateSalonAccess } from '../middleware/salon.middleware';
import { validateBody } from '../middleware/validate.middleware';
import { createServiceSchema, updateServiceSchema } from '@barberbot/validators';

export const serviceRouter = Router({ mergeParams: true });

// Public: list active services (used by client bot)
serviceRouter.get('/', listServices);

// Protected
serviceRouter.use(authenticate);
serviceRouter.use(validateSalonAccess);

serviceRouter.post('/', validateBody(createServiceSchema), createService);
serviceRouter.put('/:id', validateBody(updateServiceSchema), updateService);
serviceRouter.patch('/:id/status', toggleServiceStatus);
