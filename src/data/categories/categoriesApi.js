import apiClient from '../apiClient'
import { buildCategoryPayload } from './categoriesModels'

export const categoriesApi = {
  getAll: (params) => apiClient.get('/categories', { params }),

  getById: (id) => apiClient.get(`/categories/${id}`),

  create: (data) => {
    const payload = buildCategoryPayload(data)
    return apiClient.post('/categories', payload)
  },

  update: (id, data) => {
    const payload = buildCategoryPayload(data)
    return apiClient.patch(`/categories/${id}`, payload)
  },

  activate: (id) => apiClient.patch(`/categories/${id}/activate`),

  deactivate: (id) => apiClient.patch(`/categories/${id}/deactivate`),
}

export default categoriesApi
