import { config } from '@barberbot/config';
import { connectDB } from '@barberbot/db';

async function main() {
  await connectDB();
  // Admin Telegram bot — to be implemented in Phase 8
  console.info('Admin bot starting...');
  console.info(`Bot token configured: ${config.adminBotToken ? 'yes' : 'no'}`);
}

main().catch((err) => {
  console.error('Admin bot error:', err);
  process.exit(1);
});
