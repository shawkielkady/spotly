/**
 * Centralized Axios API Client for Spotly
 * Handles Base URL, Bearer token injection, FormData boundaries,
 * and unified response/error normalization.
 */

import axios from 'axios'
import {
  clearStoredToken,
  extractErrorMessage,
  getStoredToken,
} from './apiUtils'

const DEFAULT_API_URL = import.meta.env.DEV
  ? '/api/v1'
  : 'https://spotly-backend-production.up.railway.app/api/v1'

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || DEFAULT_API_URL
).replace(/\/+$/, '')

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    Accept: 'application/json',
    'Accept-Language': 'ar',
  },
})

/**
 * Request Interceptor:
 * - Attaches Authorization: Bearer <token> if token exists
 * - Handles FormData uploads without overwriting Content-Type boundary
 */
apiClient.interceptors.request.use(
  (config) => {
    const token = getStoredToken()
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`
    }

    if (config.data instanceof FormData) {
      delete config.headers['Content-Type']
    } else if (!config.headers['Content-Type']) {
      config.headers['Content-Type'] = 'application/json'
    }

    return config
  },
  (error) => Promise.reject(error)
)

/**
 * Response Interceptor:
 * - Unwraps response.data payload
 * - Clears token and dispatches auth:unauthorized event on 401
 * - Normalizes server validation and network errors
 */
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status

    if (status === 401) {
      clearStoredToken()
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('auth:unauthorized'))
      }
    }

    const message = extractErrorMessage(error)
    const normalizedError = new Error(message)
    normalizedError.status = status
    normalizedError.errors = error.response?.data?.errors || null
    normalizedError.data = error.response?.data || null
    normalizedError.isAxiosError = true

    return Promise.reject(normalizedError)
  }
)

export default apiClient

