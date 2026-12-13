import apiClient from '../apiClient'
import { buildUsersQueryParams } from './usersModels'

const usersApi = {
  getAll: (filters = {}) =>
    apiClient.get('/users', { params: buildUsersQueryParams(filters) }),

  getById: (id) => apiClient.get(`/users/${id}`),

  activate: (id) => apiClient.patch(`/users/${id}/activate`),

  deactivate: (id) => apiClient.patch(`/users/${id}/deactivate`),
}

export default usersApi

