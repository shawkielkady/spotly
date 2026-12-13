import apiClient from '../apiClient'
import { buildReceiptFormData } from './paymentsModels'

export const paymentsApi = {
  uploadReceipt: (bookingId, data) =>
    apiClient.post(
      `/payments/bookings/${bookingId}/receipt`,
      buildReceiptFormData(data)
    ),

  getAll: (params) => apiClient.get('/payments', { params }),

  getById: (paymentId) => apiClient.get(`/payments/${paymentId}`),

  verify: (paymentId) => apiClient.patch(`/payments/${paymentId}/verify`),

  reject: (paymentId, rejectionReason) =>
    apiClient.patch(`/payments/${paymentId}/reject`, {
      rejection_reason: String(rejectionReason || '').trim(),
    }),
}

export default paymentsApi

