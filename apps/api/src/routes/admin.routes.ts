import { Router } from 'express';
import {
  listAdmins,
  createAdmin,
  updateAdmin,
  toggleAdminStatus,
} from '../controllers/admin.controller';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';

export const adminRouter = Router();

adminRouter.use(authenticate);

adminRouter.get('/', listAdmins);
adminRouter.post('/', requireRole('superadmin'), createAdmin);
adminRouter.put('/:id', requireRole('superadmin'), updateAdmin);
adminRouter.patch('/:id/status', requireRole('superadmin'), toggleAdminStatus);
