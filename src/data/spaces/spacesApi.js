import apiClient from '../apiClient'
import { buildSpaceFormData, buildSpacesQueryParams } from './spacesModels'

export const spacesApi = {
  getAll: (filters) =>
    apiClient.get('/spaces', { params: buildSpacesQueryParams(filters) }),

  getFeatured: (params) => apiClient.get('/spaces/featured', { params }),

  getById: (id) => apiClient.get(`/spaces/${id}`),

  create: (data) => apiClient.post('/spaces', buildSpaceFormData(data)),

  update: (id, data) =>
    apiClient.patch(`/spaces/${id}`, buildSpaceFormData(data)),

  updateStatus: (id, status) =>
    apiClient.patch(`/spaces/${id}/status`, { status }),

  updateFeatured: (id, isFeatured) =>
    apiClient.patch(`/spaces/${id}/featured`, {
      is_featured: Boolean(isFeatured),
    }),
}

export default spacesApi

