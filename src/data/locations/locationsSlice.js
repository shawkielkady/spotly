import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import locationsApi from './locationsApi'
import {
  normalizeCity,
  normalizeCityList,
  normalizeDistrict,
  normalizeDistrictList,
} from './locationsModels'

const initialState = {
  cities: [],
  citiesPagination: null,
  districts: [],
  districtsPagination: null,
  loadingCities: false,
  loadingDistricts: false,
  submitting: false,
  error: null,
  fieldErrors: null,
}

// Cities Thunks
export const fetchCities = createAsyncThunk(
  'locations/fetchCities',
  async (params, { rejectWithValue }) => {
    try {
      const response = await locationsApi.getCities(params)
      const data = response?.data ?? response
      const list = Array.isArray(data) ? data : data?.cities ?? []
      return {
        items: normalizeCityList(list),
        pagination: data?.pagination ?? null,
      }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل المدن',
      })
    }
  }
)

export const createCity = createAsyncThunk(
  'locations/createCity',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await locationsApi.createCity(formData)
      const data = response?.data ?? response
      return normalizeCity(data?.city ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر إضافة المدينة',
        errors: error.errors || null,
      })
    }
  }
)

export const updateCity = createAsyncThunk(
  'locations/updateCity',
  async ({ id, data: formData }, { rejectWithValue }) => {
    try {
      const response = await locationsApi.updateCity(id, formData)
      const data = response?.data ?? response
      return normalizeCity(data?.city ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحديث المدينة',
        errors: error.errors || null,
      })
    }
  }
)

export const activateCity = createAsyncThunk(
  'locations/activateCity',
  async (id, { rejectWithValue }) => {
    try {
      const response = await locationsApi.activateCity(id)
      const data = response?.data ?? response
      return normalizeCity(data?.city ?? data) ?? { id, isActive: true }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تفعيل المدينة',
      })
    }
  }
)

export const deactivateCity = createAsyncThunk(
  'locations/deactivateCity',
  async (id, { rejectWithValue }) => {
    try {
      const response = await locationsApi.deactivateCity(id)
      const data = response?.data ?? response
      return normalizeCity(data?.city ?? data) ?? { id, isActive: false }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تعطيل المدينة',
      })
    }
  }
)

// Districts Thunks
export const fetchDistricts = createAsyncThunk(
  'locations/fetchDistricts',
  async (params, { rejectWithValue }) => {
    try {
      const response = await locationsApi.getDistricts(params)
      const data = response?.data ?? response
      const list = Array.isArray(data) ? data : data?.districts ?? []
      return {
        items: normalizeDistrictList(list),
        pagination: data?.pagination ?? null,
      }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل المناطق',
      })
    }
  }
)

export const createDistrict = createAsyncThunk(
  'locations/createDistrict',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await locationsApi.createDistrict(formData)
      const data = response?.data ?? response
      return normalizeDistrict(data?.district ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر إضافة المنطقة',
        errors: error.errors || null,
      })
    }
  }
)

export const updateDistrict = createAsyncThunk(
  'locations/updateDistrict',
  async ({ id, data: formData }, { rejectWithValue }) => {
    try {
      const response = await locationsApi.updateDistrict(id, formData)
      const data = response?.data ?? response
      return normalizeDistrict(data?.district ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحديث المنطقة',
        errors: error.errors || null,
      })
    }
  }
)

export const activateDistrict = createAsyncThunk(
  'locations/activateDistrict',
  async (id, { rejectWithValue }) => {
    try {
      const response = await locationsApi.activateDistrict(id)
      const data = response?.data ?? response
      return normalizeDistrict(data?.district ?? data) ?? { id, isActive: true }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تفعيل المنطقة',
      })
    }
  }
)

export const deactivateDistrict = createAsyncThunk(
  'locations/deactivateDistrict',
  async (id, { rejectWithValue }) => {
    try {
      const response = await locationsApi.deactivateDistrict(id)
      const data = response?.data ?? response
      return normalizeDistrict(data?.district ?? data) ?? { id, isActive: false }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تعطيل المنطقة',
      })
    }
  }
)

const locationsSlice = createSlice({
  name: 'locations',
  initialState,
  reducers: {
    clearLocationsError: (state) => {
      state.error = null
      state.fieldErrors = null
    },
  },
  extraReducers: (builder) => {
    const applyCityUpdate = (state, action) => {
      const updated = action.payload
      const idx = state.cities.findIndex((c) => c.id === updated?.id)
      if (idx !== -1) {
        state.cities[idx] = { ...state.cities[idx], ...updated }
      }
    }

    const applyDistrictUpdate = (state, action) => {
      const updated = action.payload
      const idx = state.districts.findIndex((d) => d.id === updated?.id)
      if (idx !== -1) {
        state.districts[idx] = { ...state.districts[idx], ...updated }
      }
    }

    builder
      // Cities
      .addCase(fetchCities.pending, (state) => {
        state.loadingCities = true
        state.error = null
      })
      .addCase(fetchCities.fulfilled, (state, action) => {
        state.loadingCities = false
        state.cities = action.payload.items
        state.citiesPagination = action.payload.pagination
      })
      .addCase(fetchCities.rejected, (state, action) => {
        state.loadingCities = false
        state.error = action.payload?.message || 'تعذر تحميل المدن'
      })
      .addCase(createCity.pending, (state) => {
        state.submitting = true
        state.error = null
        state.fieldErrors = null
      })
      .addCase(createCity.fulfilled, (state, action) => {
        state.submitting = false
        if (action.payload) state.cities.push(action.payload)
      })
      .addCase(createCity.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر إضافة المدينة'
        state.fieldErrors = action.payload?.errors || null
      })
      .addCase(updateCity.pending, (state) => {
        state.submitting = true
        state.error = null
        state.fieldErrors = null
      })
      .addCase(updateCity.fulfilled, (state, action) => {
        state.submitting = false
        if (action.payload) applyCityUpdate(state, action)
      })
      .addCase(updateCity.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر تحديث المدينة'
        state.fieldErrors = action.payload?.errors || null
      })
      .addCase(activateCity.fulfilled, applyCityUpdate)
      .addCase(activateCity.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر تفعيل المدينة'
      })
      .addCase(deactivateCity.fulfilled, applyCityUpdate)
      .addCase(deactivateCity.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر تعطيل المدينة'
      })

      // Districts
      .addCase(fetchDistricts.pending, (state) => {
        state.loadingDistricts = true
        state.error = null
      })
      .addCase(fetchDistricts.fulfilled, (state, action) => {
        state.loadingDistricts = false
        state.districts = action.payload.items
        state.districtsPagination = action.payload.pagination
      })
      .addCase(fetchDistricts.rejected, (state, action) => {
        state.loadingDistricts = false
        state.error = action.payload?.message || 'تعذر تحميل المناطق'
      })
      .addCase(createDistrict.pending, (state) => {
        state.submitting = true
        state.error = null
        state.fieldErrors = null
      })
      .addCase(createDistrict.fulfilled, (state, action) => {
        state.submitting = false
        if (action.payload) state.districts.push(action.payload)
      })
      .addCase(createDistrict.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر إضافة المنطقة'
        state.fieldErrors = action.payload?.errors || null
      })
      .addCase(updateDistrict.pending, (state) => {
        state.submitting = true
        state.error = null
        state.fieldErrors = null
      })
      .addCase(updateDistrict.fulfilled, (state, action) => {
        state.submitting = false
        if (action.payload) applyDistrictUpdate(state, action)
      })
      .addCase(updateDistrict.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر تحديث المنطقة'
        state.fieldErrors = action.payload?.errors || null
      })
      .addCase(activateDistrict.fulfilled, applyDistrictUpdate)
      .addCase(activateDistrict.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر تفعيل المنطقة'
      })
      .addCase(deactivateDistrict.fulfilled, applyDistrictUpdate)
      .addCase(deactivateDistrict.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر تعطيل المنطقة'
      })
  },
})

export const { clearLocationsError } = locationsSlice.actions

export const selectCities = (state) => state.locations.cities
export const selectCitiesPagination = (state) => state.locations.citiesPagination
export const selectDistricts = (state) => state.locations.districts
export const selectDistrictsPagination = (state) =>
  state.locations.districtsPagination
export const selectLocationsLoading = (state) =>
  state.locations.loadingCities || state.locations.loadingDistricts
export const selectLocationsSubmitting = (state) => state.locations.submitting
export const selectLocationsError = (state) => state.locations.error

export default locationsSlice.reducer

