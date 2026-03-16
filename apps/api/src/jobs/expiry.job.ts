import cron from 'node-cron';
import { Booking } from '@barberbot/db';

/**
 * Expire bookings that haven't uploaded a screenshot within the time limit.
 * Runs every 5 minutes.
 */
export function startExpiryJob() {
  cron.schedule('*/5 * * * *', async () => {
    try {
      const result = await Booking.updateMany(
        {
          status: 'pending_screenshot',
          expiresAt: { $lt: new Date() },
        },
        { $set: { status: 'expired' } },
      );

      if (result.modifiedCount > 0) {
        console.info(`Expired ${result.modifiedCount} bookings without screenshots`);
      }
    } catch (err) {
      console.error('Expiry job error:', err);
    }
  });

  console.info('Booking expiry job started (every 5 minutes)');
}
