import api from './client';

export const botInfoApi = {
  get: (salonId: string) => api.get(`/salons/${salonId}/bot-info`).then((r) => r.data),
  updateQrText: (salonId: string, qrCustomText: string) =>
    api.put(`/salons/${salonId}/bot-info/qr-text`, { qrCustomText }).then((r) => r.data),
};
