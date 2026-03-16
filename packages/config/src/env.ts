import { resolve } from 'path';
import { config as dotenvConfig } from 'dotenv';

// Load .env from monorepo root
dotenvConfig({ path: resolve(__dirname, '../../../.env') });

export interface Config {
  nodeEnv: string;
  isDev: boolean;
  isProd: boolean;

  // API
  apiPort: number;
  apiUrl: string;

  // Web
  webUrl: string;

  // Database
  mongodbUri: string;

  // JWT
  jwtSecret: string;
  jwtExpiresIn: string;

  // Telegram
  clientBotToken: string;
  adminBotToken: string;
  clientBotUsername: string;

  // Cloudinary
  cloudinaryCloudName: string;
  cloudinaryApiKey: string;
  cloudinaryApiSecret: string;

  // Timezone
  defaultTimezone: string;

  // Reminders
  reminderCronInterval: string;
  reminderMaxRetries: number;

  // Booking defaults
  defaultBookingLeadTimeMinutes: number;
  defaultMaxAdvanceBookingDays: number;
  defaultScreenshotExpiryMinutes: number;
  defaultSlotIntervalMinutes: number;

  // Super admin seed
  superAdminEmail: string;
  superAdminPassword: string;
  superAdminName: string;
  superAdminPhone: string;
}

function env(key: string, fallback?: string): string {
  const value = process.env[key] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function envInt(key: string, fallback?: number): number {
  const raw = process.env[key];
  if (raw !== undefined) return parseInt(raw, 10);
  if (fallback !== undefined) return fallback;
  throw new Error(`Missing required environment variable: ${key}`);
}

export function loadConfig(): Config {
  const nodeEnv = env('NODE_ENV', 'development');

  return {
    nodeEnv,
    isDev: nodeEnv === 'development',
    isProd: nodeEnv === 'production',

    apiPort: envInt('API_PORT', 4000),
    apiUrl: env('API_URL', 'http://localhost:4000'),
    webUrl: env('WEB_URL', 'http://localhost:3000'),

    mongodbUri: env('MONGODB_URI', 'mongodb://localhost:27017/barberbot'),

    jwtSecret: env('JWT_SECRET', 'dev-jwt-secret-change-in-production'),
    jwtExpiresIn: env('JWT_EXPIRES_IN', '7d'),

    clientBotToken: env('CLIENT_BOT_TOKEN', ''),
    adminBotToken: env('ADMIN_BOT_TOKEN', ''),
    clientBotUsername: env('CLIENT_BOT_USERNAME', 'barberbotuz'),

    cloudinaryCloudName: env('CLOUDINARY_CLOUD_NAME', ''),
    cloudinaryApiKey: env('CLOUDINARY_API_KEY', ''),
    cloudinaryApiSecret: env('CLOUDINARY_API_SECRET', ''),

    defaultTimezone: env('DEFAULT_TIMEZONE', 'Asia/Tashkent'),

    reminderCronInterval: env('REMINDER_CRON_INTERVAL', '*/15 * * * *'),
    reminderMaxRetries: envInt('REMINDER_MAX_RETRIES', 3),

    defaultBookingLeadTimeMinutes: envInt('DEFAULT_BOOKING_LEAD_TIME_MINUTES', 60),
    defaultMaxAdvanceBookingDays: envInt('DEFAULT_MAX_ADVANCE_BOOKING_DAYS', 14),
    defaultScreenshotExpiryMinutes: envInt('DEFAULT_SCREENSHOT_EXPIRY_MINUTES', 30),
    defaultSlotIntervalMinutes: envInt('DEFAULT_SLOT_INTERVAL_MINUTES', 30),

    superAdminEmail: env('SUPER_ADMIN_EMAIL', 'admin@barberbot.uz'),
    superAdminPassword: env('SUPER_ADMIN_PASSWORD', 'changeme'),
    superAdminName: env('SUPER_ADMIN_NAME', 'Platform Admin'),
    superAdminPhone: env('SUPER_ADMIN_PHONE', '+998901234567'),
  };
}

export const config = loadConfig();
