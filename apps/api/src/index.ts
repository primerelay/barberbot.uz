import { config } from '@barberbot/config';
import { connectDB } from '@barberbot/db';
import { createApp } from './app';
import { startExpiryJob } from './jobs/expiry.job';
import { startReminderJob } from './jobs/reminder.job';

async function main() {
  await connectDB();

  const app = createApp();

  // Start background jobs
  startExpiryJob();
  startReminderJob();

  app.listen(config.apiPort, () => {
    console.info(`API server running on port ${config.apiPort} [${config.nodeEnv}]`);
  });
}

main().catch((err) => {
  console.error('Failed to start API server:', err);
  process.exit(1);
});
