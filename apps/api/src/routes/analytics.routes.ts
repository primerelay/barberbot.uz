import { Router } from 'express';
import { getOverview, getBusiest } from '../controllers/analytics.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateSalonAccess } from '../middleware/salon.middleware';

export const analyticsRouter = Router({ mergeParams: true });

analyticsRouter.use(authenticate);
analyticsRouter.use(validateSalonAccess);

analyticsRouter.get('/overview', getOverview);
analyticsRouter.get('/busiest-hours', getBusiest);
