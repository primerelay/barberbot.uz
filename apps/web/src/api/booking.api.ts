import api from './client';

export const bookingApi = {
  list: (salonId: string, params?: Record<string, string>) =>
    api.get(`/salons/${salonId}/bookings`, { params }).then((r) => r.data),
  getById: (salonId: string, id: string) =>
    api.get(`/salons/${salonId}/bookings/${id}`).then((r) => r.data),
  review: (salonId: string, id: string, data: { action: string; rejectionReason?: string }) =>
    api.patch(`/salons/${salonId}/bookings/${id}/review`, data).then((r) => r.data),
  updateStatus: (salonId: string, id: string, data: { status: string; cancellationReason?: string }) =>
    api.patch(`/salons/${salonId}/bookings/${id}/status`, data).then((r) => r.data),
};
