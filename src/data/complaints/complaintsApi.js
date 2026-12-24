import apiClient from '../apiClient'
import {
  buildComplaintsQueryParams,
  buildCreateComplaintPayload,
  buildUpdateComplaintPayload,
} from './complaintsModels'

export const complaintsApi = {
  create: (data) =>
    apiClient.post('/complaints', buildCreateComplaintPayload(data)),

  getAll: (filters = {}) =>
    apiClient.get('/complaints', { params: buildComplaintsQueryParams(filters) }),

  getById: (id) => apiClient.get(`/complaints/${id}`),

  update: (id, data) =>
    apiClient.patch(`/complaints/${id}`, buildUpdateComplaintPayload(data)),
}

export default complaintsApi

