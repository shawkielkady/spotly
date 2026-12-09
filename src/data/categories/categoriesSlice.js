import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import categoriesApi from './categoriesApi'
import {
  normalizeCategory,
  normalizeCategoryList,
} from './categoriesModels'

const initialState = {
  items: [],
  pagination: null,
  loading: false,
  submitting: false,
  error: null,
  fieldErrors: null,
}

export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async (params, { rejectWithValue }) => {
    try {
      const response = await categoriesApi.getAll(params)
      const data = response?.data ?? response
      const list = Array.isArray(data) ? data : data?.categories ?? []
      return {
        items: normalizeCategoryList(list),
        pagination: data?.pagination ?? null,
      }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل التصنيفات',
      })
    }
  }
)

export const createCategory = createAsyncThunk(
  'categories/createCategory',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await categoriesApi.create(formData)
      const data = response?.data ?? response
      return normalizeCategory(data?.category ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر إنشاء التصنيف',
        errors: error.errors || null,
      })
    }
  }
)

export const updateCategory = createAsyncThunk(
  'categories/updateCategory',
  async ({ id, data: formData }, { rejectWithValue }) => {
    try {
      const response = await categoriesApi.update(id, formData)
      const data = response?.data ?? response
      return normalizeCategory(data?.category ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحديث التصنيف',
        errors: error.errors || null,
      })
    }
  }
)

export const activateCategory = createAsyncThunk(
  'categories/activateCategory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await categoriesApi.activate(id)
      const data = response?.data ?? response
      return normalizeCategory(data?.category ?? data) ?? { id, isActive: true }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تفعيل التصنيف',
      })
    }
  }
)

export const deactivateCategory = createAsyncThunk(
  'categories/deactivateCategory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await categoriesApi.deactivate(id)
      const data = response?.data ?? response
      return normalizeCategory(data?.category ?? data) ?? { id, isActive: false }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تعطيل التصنيف',
      })
    }
  }
)

export const toggleCategoryStatus = createAsyncThunk(
  'categories/toggleCategoryStatus',
  async ({ id, isActive }, { rejectWithValue }) => {
    try {
      const response = isActive
        ? await categoriesApi.deactivate(id)
        : await categoriesApi.activate(id)
      const data = response?.data ?? response
      return (
        normalizeCategory(data?.category ?? data) ?? {
          id,
          isActive: !isActive,
        }
      )
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تغيير حالة التصنيف',
      })
    }
  }
)

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    clearCategoriesError: (state) => {
      state.error = null
      state.fieldErrors = null
    },
  },
  extraReducers: (builder) => {
    const applyCategoryUpdate = (state, action) => {
      const updated = action.payload
      const idx = state.items.findIndex((c) => c.id === updated?.id)
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...updated }
      }
    }

    builder
      // fetchCategories
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items
        state.pagination = action.payload.pagination
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'تعذر تحميل التصنيفات'
      })

      // createCategory
      .addCase(createCategory.pending, (state) => {
        state.submitting = true
        state.error = null
        state.fieldErrors = null
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.submitting = false
        if (action.payload) {
          state.items.push(action.payload)
        }
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر إنشاء التصنيف'
        state.fieldErrors = action.payload?.errors || null
      })

      // updateCategory
      .addCase(updateCategory.pending, (state) => {
        state.submitting = true
        state.error = null
        state.fieldErrors = null
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.submitting = false
        if (action.payload) {
          applyCategoryUpdate(state, action)
        }
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر تحديث التصنيف'
        state.fieldErrors = action.payload?.errors || null
      })

      // activate / deactivate / toggle
      .addCase(activateCategory.fulfilled, applyCategoryUpdate)
      .addCase(activateCategory.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر تفعيل التصنيف'
      })
      .addCase(deactivateCategory.fulfilled, applyCategoryUpdate)
      .addCase(deactivateCategory.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر تعطيل التصنيف'
      })
      .addCase(toggleCategoryStatus.fulfilled, applyCategoryUpdate)
      .addCase(toggleCategoryStatus.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر تغيير حالة التصنيف'
      })
  },
})

export const { clearCategoriesError } = categoriesSlice.actions

export const selectCategories = (state) => state.categories.items
export const selectCategoriesPagination = (state) => state.categories.pagination
export const selectCategoriesLoading = (state) => state.categories.loading
export const selectCategoriesSubmitting = (state) => state.categories.submitting
export const selectCategoriesError = (state) => state.categories.error

export default categoriesSlice.reducer
