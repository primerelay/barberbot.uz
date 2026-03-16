/**
 * Format price in UZS: 30000 → "30 000 so'm"
 */
export function formatPrice(price: number): string {
  return `${price.toLocaleString('ru-RU')} so'm`;
}

/**
 * Format duration: 30 → "30 daqiqa"
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} daqiqa`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (m === 0) return `${h} soat`;
  return `${h} soat ${m} daqiqa`;
}

/**
 * Capitalize first letter.
 */
export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}
