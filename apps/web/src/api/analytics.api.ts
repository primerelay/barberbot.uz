import api from './client';

export const analyticsApi = {
  overview: (salonId: string) =>
    api.get(`/salons/${salonId}/analytics/overview`).then((r) => r.data),
  busiestHours: (salonId: string) =>
    api.get(`/salons/${salonId}/analytics/busiest-hours`).then((r) => r.data),
};
