import api from './client';

export const salonApi = {
  list: () => api.get('/salons').then((r) => r.data),
  getById: (id: string) => api.get(`/salons/${id}`).then((r) => r.data),
  getBySlug: (slug: string) => api.get(`/salons/slug/${slug}`).then((r) => r.data),
  create: (data: any) => api.post('/salons', data).then((r) => r.data),
  update: (id: string, data: any) => api.put(`/salons/${id}`, data).then((r) => r.data),
  toggleStatus: (id: string) => api.patch(`/salons/${id}/status`).then((r) => r.data),
};
