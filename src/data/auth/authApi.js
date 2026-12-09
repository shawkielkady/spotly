import apiClient from '../apiClient'
import { buildLoginPayload, buildRegisterPayload } from './authModels'

export const authApi = {
  register: (data) => {
    const payload = buildRegisterPayload(data)
    return apiClient.post('/auth/register', payload)
  },

  login: (credentials) => {
    const payload = buildLoginPayload(credentials)
    return apiClient.post('/auth/login', payload)
  },

  fetchMe: () => apiClient.get('/auth/me'),

  logout: () => apiClient.post('/auth/logout'),
}

export default authApi

