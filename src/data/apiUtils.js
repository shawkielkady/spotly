/**
 * API Utilities, Token Storage Helpers & Error Normalizers
 */

const TOKEN_STORAGE_KEY = 'spotly_token'

export function getStoredToken() {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(TOKEN_STORAGE_KEY)
}

export function setStoredToken(token) {
  if (typeof window === 'undefined') return
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token)
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
  }
}

export function clearStoredToken() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(TOKEN_STORAGE_KEY)
}

/**
 * Extracts a normalized, human-readable error message from Axios errors or API responses.
 */
export function extractErrorMessage(
  error,
  fallback = 'حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.'
) {
  if (!error) return fallback
  if (typeof error === 'string') return error

  const data = error.response?.data

  if (data) {
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      const firstErr = data.errors[0]
      if (typeof firstErr?.message === 'string' && firstErr.message.trim()) {
        return firstErr.message
      }
    }

    if (typeof data.message === 'string' && data.message.trim()) {
      if (data.errors && typeof data.errors === 'object' && !Array.isArray(data.errors)) {
        const firstKey = Object.keys(data.errors)[0]
        const firstVal = data.errors[firstKey]
        if (Array.isArray(firstVal) && firstVal.length > 0) {
          return `${data.message}: ${firstVal[0]}`
        }
        if (typeof firstVal === 'string') {
          return `${data.message}: ${firstVal}`
        }
      }
      return data.message
    }

    if (data.errors && typeof data.errors === 'object' && !Array.isArray(data.errors)) {
      const firstKey = Object.keys(data.errors)[0]
      const firstVal = data.errors[firstKey]
      if (Array.isArray(firstVal) && firstVal.length > 0) return firstVal[0]
      if (typeof firstVal === 'string') return firstVal
    }

    if (typeof data.error === 'string') return data.error
  }

  if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
    return 'انتهت مهلة الاتصال بالسيرفر. يرجى التحقق من اتصال الإنترنت والمحاولة ثانية.'
  }

  if (error.message === 'Network Error' || !error.response) {
    return 'تعذر الاتصال بالسيرفر. يرجى التأكد من اتصال الإنترنت.'
  }

  return error.message || fallback
}

