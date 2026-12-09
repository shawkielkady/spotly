import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import spacesApi from './spacesApi'
import { normalizeSpace, normalizeSpaceList } from './spacesModels'

const initialState = {
  items: [],
  featuredItems: [],
  currentSpace: null,
  pagination: null,
  loading: false,
  featuredLoading: false,
  detailsLoading: false,
  submitting: false,
  error: null,
}

export const fetchSpaces = createAsyncThunk(
  'spaces/fetchSpaces',
  async (filters, { rejectWithValue }) => {
    try {
      const response = await spacesApi.getAll(filters)
      const data = response?.data ?? response
      const list = Array.isArray(data) ? data : data?.spaces ?? []
      return {
        items: normalizeSpaceList(list),
        pagination: data?.pagination ?? null,
      }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل المساحات',
      })
    }
  }
)

export const fetchFeaturedSpaces = createAsyncThunk(
  'spaces/fetchFeaturedSpaces',
  async (params, { rejectWithValue }) => {
    try {
      const response = await spacesApi.getFeatured(params)
      const data = response?.data ?? response
      const list = Array.isArray(data) ? data : data?.spaces ?? []
      return normalizeSpaceList(list)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل المساحات المميزة',
      })
    }
  }
)

export const fetchSpaceById = createAsyncThunk(
  'spaces/fetchSpaceById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await spacesApi.getById(id)
      const data = response?.data ?? response
      return normalizeSpace(data?.space ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل تفاصيل المساحة',
      })
    }
  }
)

export const createSpace = createAsyncThunk(
  'spaces/createSpace',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await spacesApi.create(formData)
      const data = response?.data ?? response
      return normalizeSpace(data?.space ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر إنشاء المساحة',
      })
    }
  }
)

export const updateSpace = createAsyncThunk(
  'spaces/updateSpace',
  async ({ id, data: formData }, { rejectWithValue }) => {
    try {
      const response = await spacesApi.update(id, formData)
      const data = response?.data ?? response
      return normalizeSpace(data?.space ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحديث المساحة',
      })
    }
  }
)

export const updateSpaceStatus = createAsyncThunk(
  'spaces/updateSpaceStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await spacesApi.updateStatus(id, status)
      const data = response?.data ?? response
      return normalizeSpace(data?.space ?? data) ?? { id, status }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحديث حالة النشر',
      })
    }
  }
)

export const toggleSpaceFeatured = createAsyncThunk(
  'spaces/toggleSpaceFeatured',
  async ({ id, isFeatured }, { rejectWithValue }) => {
    try {
      const response = await spacesApi.updateFeatured(id, isFeatured)
      const data = response?.data ?? response
      return (
        normalizeSpace(data?.space ?? data) ?? {
          id,
          isFeatured: Boolean(isFeatured),
        }
      )
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحديث حالة التمييز',
      })
    }
  }
)

const spacesSlice = createSlice({
  name: 'spaces',
  initialState,
  reducers: {
    clearSpacesError: (state) => {
      state.error = null
    },
    clearCurrentSpace: (state) => {
      state.currentSpace = null
    },
  },
  extraReducers: (builder) => {
    const applySpaceUpdate = (state, action) => {
      const updated = action.payload
      if (!updated) return
      const idx = state.items.findIndex((s) => s.id === updated.id)
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...updated }
      }
      if (state.currentSpace?.id === updated.id) {
        state.currentSpace = { ...state.currentSpace, ...updated }
      }
    }

    builder
      // fetchSpaces
      .addCase(fetchSpaces.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchSpaces.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items
        state.pagination = action.payload.pagination
      })
      .addCase(fetchSpaces.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'تعذر تحميل المساحات'
      })

      // fetchFeaturedSpaces
      .addCase(fetchFeaturedSpaces.pending, (state) => {
        state.featuredLoading = true
      })
      .addCase(fetchFeaturedSpaces.fulfilled, (state, action) => {
        state.featuredLoading = false
        state.featuredItems = action.payload
      })
      .addCase(fetchFeaturedSpaces.rejected, (state) => {
        state.featuredLoading = false
      })

      // fetchSpaceById
      .addCase(fetchSpaceById.pending, (state) => {
        state.detailsLoading = true
        state.error = null
      })
      .addCase(fetchSpaceById.fulfilled, (state, action) => {
        state.detailsLoading = false
        state.currentSpace = action.payload
      })
      .addCase(fetchSpaceById.rejected, (state, action) => {
        state.detailsLoading = false
        state.error = action.payload?.message || 'تعذر تحميل تفاصيل المساحة'
      })

      // createSpace
      .addCase(createSpace.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(createSpace.fulfilled, (state, action) => {
        state.submitting = false
        if (action.payload) {
          state.items.unshift(action.payload)
        }
      })
      .addCase(createSpace.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر إنشاء المساحة'
      })

      // updateSpace
      .addCase(updateSpace.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(updateSpace.fulfilled, (state, action) => {
        state.submitting = false
        applySpaceUpdate(state, action)
      })
      .addCase(updateSpace.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر تحديث المساحة'
      })

      // status & featured
      .addCase(updateSpaceStatus.fulfilled, applySpaceUpdate)
      .addCase(updateSpaceStatus.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر تحديث حالة النشر'
      })
      .addCase(toggleSpaceFeatured.fulfilled, applySpaceUpdate)
      .addCase(toggleSpaceFeatured.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر تحديث حالة التمييز'
      })
  },
})

export const { clearSpacesError, clearCurrentSpace } = spacesSlice.actions

export const selectSpaces = (state) => state.spaces.items
export const selectFeaturedSpaces = (state) => state.spaces.featuredItems
export const selectFeaturedSpacesLoading = (state) =>
  state.spaces.featuredLoading
export const selectCurrentSpace = (state) => state.spaces.currentSpace
export const selectSpacesPagination = (state) => state.spaces.pagination
export const selectSpacesLoading = (state) => state.spaces.loading
export const selectSpaceDetailsLoading = (state) => state.spaces.detailsLoading
export const selectSpacesSubmitting = (state) => state.spaces.submitting
export const selectSpacesError = (state) => state.spaces.error

export default spacesSlice.reducer

