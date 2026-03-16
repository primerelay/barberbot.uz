import { SLUG_REGEX } from '@barberbot/constants';

/**
 * Generate a URL-safe slug from a name.
 * "Top Chi Sartarosh" → "top-chi-sartarosh"
 */
export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Validate slug format.
 */
export function isValidSlug(slug: string): boolean {
  return SLUG_REGEX.test(slug);
}
