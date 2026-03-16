/** Pagination defaults */
export const DEFAULT_PAGE = 1;
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

/** Booking limits */
export const MIN_SERVICE_DURATION = 10;
export const MAX_SERVICE_DURATION = 240;
export const MAX_ADVANCE_BOOKING_DAYS = 30;

/** Slug constraints */
export const MIN_SLUG_LENGTH = 3;
export const MAX_SLUG_LENGTH = 50;

/** Phone */
export const UZ_PHONE_REGEX = /^\+998[0-9]{9}$/;

/** Slug */
export const SLUG_REGEX = /^[a-z0-9][a-z0-9-]{1,48}[a-z0-9]$/;

/** Screenshot */
export const MAX_SCREENSHOT_SIZE_MB = 10;
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
