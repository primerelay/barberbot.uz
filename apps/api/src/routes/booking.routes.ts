import { Router } from 'express';
import multer from 'multer';
import {
  listBookings,
  getBooking,
  createNewBooking,
  uploadScreenshot,
  reviewScreenshot,
  updateBookingStatus,
  getSlots,
} from '../controllers/booking.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateSalonAccess } from '../middleware/salon.middleware';
import { validateBody, validateQuery } from '../middleware/validate.middleware';
import {
  createBookingSchema,
  reviewScreenshotSchema,
  updateBookingStatusSchema,
  slotQuerySchema,
} from '@barberbot/validators';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (_req, file, cb) => {
    if (['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG, PNG, and WebP images are allowed'));
    }
  },
});

export const bookingRouter = Router({ mergeParams: true });

// Public: get available slots (used by client bot)
bookingRouter.get('/slots', validateQuery(slotQuerySchema), getSlots);

// Booking creation (can be called by bot without web auth)
bookingRouter.post('/', validateBody(createBookingSchema), createNewBooking);

// Screenshot upload (can be called by bot)
bookingRouter.patch('/:id/screenshot', upload.single('screenshot'), uploadScreenshot);

// Protected: admin-only operations
bookingRouter.use(authenticate);
bookingRouter.use(validateSalonAccess);

bookingRouter.get('/', listBookings);
bookingRouter.get('/:id', getBooking);
bookingRouter.patch('/:id/review', validateBody(reviewScreenshotSchema), reviewScreenshot);
bookingRouter.patch('/:id/status', validateBody(updateBookingStatusSchema), updateBookingStatus);
