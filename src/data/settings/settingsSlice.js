import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import settingsApi from './settingsApi'
import { normalizeSettings } from './settingsModels'

const initialState = {
  data: null,
  loading: false,
  submitting: false,
  saved: false,
  error: null,
}

export const fetchPublicSettings = createAsyncThunk(
  'settings/fetchPublicSettings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await settingsApi.getPublic()
      const payload = response?.data ?? response
      return normalizeSettings(payload?.settings ?? payload)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل إعدادات المنصة',
      })
    }
  }
)

export const fetchAdminSettings = createAsyncThunk(
  'settings/fetchAdminSettings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await settingsApi.getAdmin()
      const payload = response?.data ?? response
      return normalizeSettings(payload?.settings ?? payload)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل إعدادات الإدارة',
      })
    }
  }
)

export const updateSettings = createAsyncThunk(
  'settings/updateSettings',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await settingsApi.update(formData)
      const payload = response?.data ?? response
      return normalizeSettings(payload?.settings ?? payload)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر حفظ الإعدادات',
      })
    }
  }
)

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    clearSettingsStatus: (state) => {
      state.error = null
      state.saved = false
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchPublicSettings
      .addCase(fetchPublicSettings.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchPublicSettings.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(fetchPublicSettings.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'تعذر تحميل إعدادات المنصة'
      })

      // fetchAdminSettings
      .addCase(fetchAdminSettings.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAdminSettings.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(fetchAdminSettings.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'تعذر تحميل إعدادات الإدارة'
      })

      // updateSettings
      .addCase(updateSettings.pending, (state) => {
        state.submitting = true
        state.saved = false
        state.error = null
      })
      .addCase(updateSettings.fulfilled, (state, action) => {
        state.submitting = false
        state.saved = true
        if (action.payload) {
          state.data = action.payload
        }
      })
      .addCase(updateSettings.rejected, (state, action) => {
        state.submitting = false
        state.saved = false
        state.error = action.payload?.message || 'تعذر حفظ الإعدادات'
      })
  },
})

export const { clearSettingsStatus } = settingsSlice.actions

export const selectSettings = (state) => state.settings.data
export const selectSettingsLoading = (state) => state.settings.loading
export const selectSettingsSubmitting = (state) => state.settings.submitting
export const selectSettingsSaved = (state) => state.settings.saved
export const selectSettingsError = (state) => state.settings.error

export default settingsSlice.reducer

