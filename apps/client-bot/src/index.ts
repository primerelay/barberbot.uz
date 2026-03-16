import { config } from '@barberbot/config';
import { connectDB } from '@barberbot/db';

async function main() {
  await connectDB();
  // Client Telegram bot — to be implemented in Phase 7
  console.info('Client bot starting...');
  console.info(`Bot token configured: ${config.clientBotToken ? 'yes' : 'no'}`);
}

main().catch((err) => {
  console.error('Client bot error:', err);
  process.exit(1);
});
