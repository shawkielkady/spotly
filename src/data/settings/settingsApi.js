import apiClient from '../apiClient'
import { buildSettingsPayload } from './settingsModels'

export const settingsApi = {
  getPublic: () => apiClient.get('/settings'),

  getAdmin: () => apiClient.get('/settings/admin'),

  update: (data) => {
    const payload = buildSettingsPayload(data)
    return apiClient.patch('/settings', payload)
  },
}

export default settingsApi

