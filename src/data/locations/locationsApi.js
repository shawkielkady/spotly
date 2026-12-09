import apiClient from '../apiClient'
import { buildCityPayload, buildDistrictPayload } from './locationsModels'

export const locationsApi = {
  // Cities
  getCities: (params) => apiClient.get('/cities', { params }),
  getCityById: (id) => apiClient.get(`/cities/${id}`),
  createCity: (data) => apiClient.post('/cities', buildCityPayload(data)),
  updateCity: (id, data) =>
    apiClient.patch(`/cities/${id}`, buildCityPayload(data)),
  activateCity: (id) => apiClient.patch(`/cities/${id}/activate`),
  deactivateCity: (id) => apiClient.patch(`/cities/${id}/deactivate`),

  // Districts
  getDistricts: (params) => apiClient.get('/districts', { params }),
  getDistrictById: (id) => apiClient.get(`/districts/${id}`),
  createDistrict: (data) =>
    apiClient.post('/districts', buildDistrictPayload(data)),
  updateDistrict: (id, data) =>
    apiClient.patch(`/districts/${id}`, buildDistrictPayload(data)),
  activateDistrict: (id) => apiClient.patch(`/districts/${id}/activate`),
  deactivateDistrict: (id) => apiClient.patch(`/districts/${id}/deactivate`),
}

export default locationsApi

