import { Router } from 'express';
import { authRouter } from './auth.routes';
import { salonRouter } from './salon.routes';
import { adminRouter } from './admin.routes';
import { barberRouter } from './barber.routes';
import { serviceRouter } from './service.routes';
import { bookingRouter } from './booking.routes';
import { clientRouter } from './client.routes';
import { noteRouter } from './note.routes';
import { analyticsRouter } from './analytics.routes';
import { settingsRouter } from './settings.routes';
import { botInfoRouter } from './bot-info.routes';

export const router = Router();

// Health check
router.get('/health', (_req, res) => {
  res.json({ success: true, data: { status: 'ok', timestamp: new Date().toISOString() } });
});

// Auth (no auth required)
router.use('/auth', authRouter);

// Salon sub-resource routes (MUST be before /salons to avoid salonRouter intercepting)
router.use('/salons/:salonId/barbers', barberRouter);
router.use('/salons/:salonId/services', serviceRouter);
router.use('/salons/:salonId/bookings', bookingRouter);
router.use('/salons/:salonId/clients/:clientId/notes', noteRouter);
router.use('/salons/:salonId/clients', clientRouter);
router.use('/salons/:salonId/analytics', analyticsRouter);
router.use('/salons/:salonId/settings', settingsRouter);
router.use('/salons/:salonId/bot-info', botInfoRouter);

// Salon root routes
router.use('/salons', salonRouter);

// Admin routes
router.use('/admins', adminRouter);

// Direct client routes (super admin)
router.use('/clients', clientRouter);
