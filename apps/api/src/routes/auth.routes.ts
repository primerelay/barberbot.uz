import { Router } from 'express';
import { login, getMe, changePassword } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateBody } from '../middleware/validate.middleware';
import { loginSchema, changePasswordSchema } from '@barberbot/validators';

export const authRouter = Router();

authRouter.post('/login', validateBody(loginSchema), login);
authRouter.get('/me', authenticate, getMe);
authRouter.post('/change-password', authenticate, validateBody(changePasswordSchema), changePassword);
