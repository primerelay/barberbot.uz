import api from './client';

export const authApi = {
  login: (login: string, password: string) =>
    api.post('/auth/login', { login, password }).then((r) => r.data),
  getMe: () => api.get('/auth/me').then((r) => r.data),
};
