import type { DayOfWeek } from '@barberbot/types';

/**
 * Get day of week name from a Date object.
 */
export function getDayOfWeek(date: Date): DayOfWeek {
  const days: DayOfWeek[] = [
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
  ];
  return days[date.getDay()];
}

/**
 * Parse "HH:mm" string into total minutes from midnight.
 */
export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

/**
 * Convert total minutes from midnight to "HH:mm" string.
 */
export function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/**
 * Build a full Date from a date string and time string.
 * @param dateStr "2026-03-20"
 * @param timeStr "14:00"
 * @param timezone Default "Asia/Tashkent"
 */
export function buildDateTime(dateStr: string, timeStr: string): Date {
  return new Date(`${dateStr}T${timeStr}:00+05:00`); // UZ is UTC+5
}

/**
 * Check if two time ranges overlap.
 * Ranges are [startA, endA) and [startB, endB) in minutes.
 */
export function timeRangesOverlap(
  startA: number,
  endA: number,
  startB: number,
  endB: number,
): boolean {
  return startA < endB && startB < endA;
}

/**
 * Format date for display: "20 mart 2026"
 */
export function formatDateUz(date: Date): string {
  const months = [
    'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
    'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr',
  ];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

/**
 * Get today's date string in ISO format: "2026-03-20"
 */
export function todayDateStr(): string {
  return new Date().toISOString().split('T')[0];
}

/**
 * Get an array of next N date strings starting from today.
 */
export function getNextDays(count: number): string[] {
  const dates: string[] = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
}
