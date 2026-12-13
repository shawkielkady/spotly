import apiClient from '../apiClient'
import { buildCreateBookingPayload } from './bookingsModels'

export const bookingsApi = {
  create: (data) =>
    apiClient.post('/bookings', buildCreateBookingPayload(data)),

  getAll: (params) => apiClient.get('/bookings', { params }),

  getById: (id) => apiClient.get(`/bookings/${id}`),

  approve: (id) => apiClient.patch(`/bookings/${id}/approve`),

  reject: (id, rejectionReason) =>
    apiClient.patch(`/bookings/${id}/reject`, {
      rejection_reason: String(rejectionReason || '').trim(),
    }),

  cancel: (id) => apiClient.patch(`/bookings/${id}/cancel`),

  complete: (id) => apiClient.patch(`/bookings/${id}/complete`),
}

export default bookingsApi

