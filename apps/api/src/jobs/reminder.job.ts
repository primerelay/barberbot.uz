import cron from 'node-cron';
import { Booking, ReminderLog } from '@barberbot/db';
import { config } from '@barberbot/config';

/**
 * Send Telegram reminders for upcoming confirmed bookings.
 * Runs on configurable interval (default: every 15 minutes).
 */
export function startReminderJob() {
  cron.schedule(config.reminderCronInterval, async () => {
    try {
      await processReminders('24h', 23, 25);
      await processReminders('1h', 0.75, 1.25);
    } catch (err) {
      console.error('Reminder job error:', err);
    }
  });

  console.info(`Reminder job started (${config.reminderCronInterval})`);
}

async function processReminders(type: '24h' | '1h', hoursMin: number, hoursMax: number) {
  const now = new Date();
  const from = new Date(now.getTime() + hoursMin * 60 * 60 * 1000);
  const to = new Date(now.getTime() + hoursMax * 60 * 60 * 1000);

  const field = type === '24h' ? 'reminderSent24h' : 'reminderSent1h';

  const bookings = await Booking.find({
    status: 'confirmed',
    [field]: false,
    startDateTime: { $gte: from, $lte: to },
  }).populate('clientId', 'chatId firstName');

  for (const booking of bookings) {
    const client = booking.clientId as any;
    if (!client?.chatId) continue;

    try {
      // TODO: Send actual Telegram message via bot API
      // For now, log the reminder
      console.info(
        `[REMINDER ${type}] Booking ${booking._id} for client ${client.firstName} at ${booking.startTime}`,
      );

      booking[field] = true;
      await booking.save();

      await ReminderLog.create({
        bookingId: booking._id,
        type,
        success: true,
      });
    } catch (err) {
      const retryCount =
        (await ReminderLog.countDocuments({ bookingId: booking._id, type, success: false })) + 1;

      await ReminderLog.create({
        bookingId: booking._id,
        type,
        success: false,
        errorMessage: (err as Error).message,
        retryCount,
      });

      // After max retries, mark as sent to stop retrying
      if (retryCount >= config.reminderMaxRetries) {
        booking[field] = true;
        await booking.save();
        console.error(`Reminder ${type} for booking ${booking._id} failed after ${retryCount} retries`);
      }
    }
  }
}
