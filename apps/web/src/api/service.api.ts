import api from './client';

export const serviceApi = {
  list: (salonId: string) => api.get(`/salons/${salonId}/services`).then((r) => r.data),
  create: (salonId: string, data: any) =>
    api.post(`/salons/${salonId}/services`, data).then((r) => r.data),
  update: (salonId: string, id: string, data: any) =>
    api.put(`/salons/${salonId}/services/${id}`, data).then((r) => r.data),
  toggleStatus: (salonId: string, id: string) =>
    api.patch(`/salons/${salonId}/services/${id}/status`).then((r) => r.data),
};
