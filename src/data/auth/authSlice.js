import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import authApi from './authApi'
import { normalizeUser, USER_ROLES } from './authModels'
import {
  clearStoredToken,
  getStoredToken,
  setStoredToken,
} from '../apiUtils'

const initialToken = getStoredToken()

const initialState = {
  user: null,
  token: initialToken,
  isAuthenticated: Boolean(initialToken),
  loading: false,
  error: null,
  fieldErrors: null,
}

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await authApi.register(formData)
      const data = response?.data ?? response
      return {
        user: normalizeUser(data?.user ?? data),
        message: response?.message || 'تم إنشاء الحساب بنجاح',
      }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر إنشاء الحساب',
        errors: error.errors || null,
      })
    }
  }
)

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authApi.login(credentials)
      const data = response?.data ?? response
      const token = data?.token ?? null
      const user = normalizeUser(data?.user)

      if (token) setStoredToken(token)

      return { token, user }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'فشل تسجيل الدخول',
        errors: error.errors || null,
      })
    }
  }
)

export const fetchCurrentUser = createAsyncThunk(
  'auth/fetchCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authApi.fetchMe()
      const data = response?.data ?? response
      return normalizeUser(data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر جلب بيانات المستخدم',
      })
    }
  }
)

export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      await authApi.logout()
      clearStoredToken()
      return true
    } catch (error) {
      clearStoredToken()
      return rejectWithValue({
        message: error.message || 'حدث خطأ أثناء تسجيل الخروج',
      })
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError: (state) => {
      state.error = null
      state.fieldErrors = null
    },
    setCredentials: (state, action) => {
      const { token, user } = action.payload || {}
      state.token = token ?? null
      state.user = normalizeUser(user)
      state.isAuthenticated = Boolean(token)
      if (token) setStoredToken(token)
    },
    logoutLocal: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.error = null
      state.fieldErrors = null
      clearStoredToken()
    },
  },
  extraReducers: (builder) => {
    builder
      // registerUser
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
        state.fieldErrors = null
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'تعذر إنشاء الحساب'
        state.fieldErrors = action.payload?.errors || null
      })

      // loginUser
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
        state.fieldErrors = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
        state.isAuthenticated = Boolean(action.payload.token)
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'فشل تسجيل الدخول'
        state.fieldErrors = action.payload?.errors || null
      })

      // fetchCurrentUser
      .addCase(fetchCurrentUser.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.isAuthenticated = Boolean(action.payload)
      })
      .addCase(fetchCurrentUser.rejected, (state, action) => {
        state.loading = false
        state.user = null
        state.token = null
        state.isAuthenticated = false
        state.error = action.payload?.message || null
        clearStoredToken()
      })

      // logoutUser
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.isAuthenticated = false
        state.error = null
        state.fieldErrors = null
      })
      .addCase(logoutUser.rejected, (state) => {
        state.user = null
        state.token = null
        state.isAuthenticated = false
      })
  },
})

export const { clearAuthError, setCredentials, logoutLocal } = authSlice.actions

export const selectAuth = (state) => state.auth
export const selectCurrentUser = (state) => state.auth.user
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectIsAdmin = (state) =>
  state.auth.user?.role === USER_ROLES.ADMIN
export const selectAuthLoading = (state) => state.auth.loading
export const selectAuthError = (state) => state.auth.error

export default authSlice.reducer

