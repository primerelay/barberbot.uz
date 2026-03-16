import type { NoteType } from '@barberbot/types';

export const NOTE_TYPES: NoteType[] = [
  'returning',
  'vip',
  'debtor',
  'frequent_canceller',
  'custom',
];

export const NOTE_TYPE_LABELS: Record<NoteType, string> = {
  returning: 'Returning client',
  vip: 'VIP client',
  debtor: 'Debtor',
  frequent_canceller: 'Frequently cancels',
  custom: 'Custom note',
};
