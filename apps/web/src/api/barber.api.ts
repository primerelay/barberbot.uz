import api from './client';

export const barberApi = {
  list: (salonId: string) => api.get(`/salons/${salonId}/barbers`).then((r) => r.data),
  create: (salonId: string, data: any) =>
    api.post(`/salons/${salonId}/barbers`, data).then((r) => r.data),
  update: (salonId: string, id: string, data: any) =>
    api.put(`/salons/${salonId}/barbers/${id}`, data).then((r) => r.data),
  toggleStatus: (salonId: string, id: string) =>
    api.patch(`/salons/${salonId}/barbers/${id}/status`).then((r) => r.data),
};
