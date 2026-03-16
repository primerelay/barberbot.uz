import { Router } from 'express';
import { listClients, getClient, toggleClientBlock } from '../controllers/client.controller';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { validateSalonAccess } from '../middleware/salon.middleware';

export const clientRouter = Router({ mergeParams: true });

clientRouter.use(authenticate);

// If salonId is in params, validate salon access
clientRouter.get('/', validateSalonAccess, listClients);

// Direct client routes (no salonId needed)
clientRouter.get('/:id', getClient);
clientRouter.patch('/:id/block', requireRole('superadmin'), toggleClientBlock);
