import apiClient from '../apiClient'
import { buildLoginPayload } from './authModels'

/**
 * Auth API Service Structure
 * Endpoints are intentionally structured here and will be connected in the next step.
 */
export const authApi = {
  login: (credentials) => {
    const payload = buildLoginPayload(credentials)
    return apiClient.post('/auth/login', payload)
  },

  fetchMe: () => apiClient.get('/auth/me'),

  logout: () => apiClient.post('/auth/logout'),
}

export default authApi

