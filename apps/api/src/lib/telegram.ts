import { config } from '@barberbot/config';

/**
 * Send a Telegram message to a chat using the Bot API.
 * Used by the API for notifications (e.g., reminders, booking updates).
 */
export async function sendTelegramMessage(
  chatId: number,
  text: string,
  botToken?: string,
): Promise<boolean> {
  const token = botToken ?? config.clientBotToken;
  if (!token) {
    console.warn('No bot token configured, skipping Telegram message');
    return false;
  }

  try {
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
      }),
    });

    const result = (await response.json()) as { ok: boolean };
    return result.ok === true;
  } catch (err) {
    console.error(`Failed to send Telegram message to ${chatId}:`, err);
    return false;
  }
}
