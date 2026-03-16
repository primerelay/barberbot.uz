import { UZ_PHONE_REGEX } from '@barberbot/constants';

/**
 * Normalize phone number: strip spaces, dashes, parentheses.
 */
export function normalizePhone(phone: string): string {
  return phone.replace(/[\s\-()]/g, '');
}

/**
 * Validate Uzbekistan phone number format: +998XXXXXXXXX
 */
export function isValidUzPhone(phone: string): boolean {
  return UZ_PHONE_REGEX.test(normalizePhone(phone));
}

/**
 * Format phone for display: +998 90 123 45 67
 */
export function formatPhone(phone: string): string {
  const clean = normalizePhone(phone);
  if (clean.length !== 13) return clean;
  return `${clean.slice(0, 4)} ${clean.slice(4, 6)} ${clean.slice(6, 9)} ${clean.slice(9, 11)} ${clean.slice(11)}`;
}
