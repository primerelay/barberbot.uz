import api from './client';

export const adminApi = {
  list: () => api.get('/admins').then((r) => r.data),
  create: (data: any) => api.post('/admins', data).then((r) => r.data),
  toggleStatus: (id: string) => api.patch(`/admins/${id}/status`).then((r) => r.data),
};
