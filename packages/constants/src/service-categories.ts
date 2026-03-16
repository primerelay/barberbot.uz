import type { ServiceCategory } from '@barberbot/types';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'haircut',
  'beard',
  'styling',
  'combo',
  'other',
];

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategory, string> = {
  haircut: 'Soch olish',
  beard: 'Soqol olish',
  styling: 'Styling',
  combo: 'Combo',
  other: 'Boshqa',
};
