import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import complaintsApi from './complaintsApi'
import {
  normalizeComplaint,
  normalizeComplaintList,
} from './complaintsModels'

const initialState = {
  items: [],
  currentComplaint: null,
  pagination: null,
  loading: false,
  detailsLoading: false,
  submitting: false,
  error: null,
}

export const createComplaint = createAsyncThunk(
  'complaints/createComplaint',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await complaintsApi.create(payload)
      const data = response?.data ?? response
      return normalizeComplaint(data?.complaint ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر إرسال الشكوى',
      })
    }
  }
)

export const fetchComplaints = createAsyncThunk(
  'complaints/fetchComplaints',
  async (params, { rejectWithValue }) => {
    try {
      const response = await complaintsApi.getAll(params)
      const data = response?.data ?? response
      const list = Array.isArray(data) ? data : data?.complaints ?? []
      return {
        items: normalizeComplaintList(list),
        pagination: data?.pagination ?? null,
      }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل الشكاوى',
      })
    }
  }
)

export const fetchComplaintById = createAsyncThunk(
  'complaints/fetchComplaintById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await complaintsApi.getById(id)
      const data = response?.data ?? response
      return normalizeComplaint(data?.complaint ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل تفاصيل الشكوى',
      })
    }
  }
)

export const updateComplaint = createAsyncThunk(
  'complaints/updateComplaint',
  async ({ id, status, adminNotes }, { rejectWithValue }) => {
    try {
      const response = await complaintsApi.update(id, { status, adminNotes })
      const data = response?.data ?? response
      return normalizeComplaint(data?.complaint ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحديث الشكوى',
      })
    }
  }
)

const complaintsSlice = createSlice({
  name: 'complaints',
  initialState,
  reducers: {
    clearComplaintsError: (state) => {
      state.error = null
    },
    clearCurrentComplaint: (state) => {
      state.currentComplaint = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createComplaint.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(createComplaint.fulfilled, (state, action) => {
        state.submitting = false
        if (action.payload) {
          state.items = [action.payload, ...state.items]
          if (state.pagination && typeof state.pagination.total === 'number') {
            state.pagination = {
              ...state.pagination,
              total: state.pagination.total + 1,
            }
          }
        }
      })
      .addCase(createComplaint.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر إرسال الشكوى'
      })

      .addCase(fetchComplaints.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchComplaints.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items
        state.pagination = action.payload.pagination
      })
      .addCase(fetchComplaints.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'تعذر تحميل الشكاوى'
      })

      .addCase(fetchComplaintById.pending, (state) => {
        state.detailsLoading = true
        state.error = null
      })
      .addCase(fetchComplaintById.fulfilled, (state, action) => {
        state.detailsLoading = false
        state.currentComplaint = action.payload
      })
      .addCase(fetchComplaintById.rejected, (state, action) => {
        state.detailsLoading = false
        state.error = action.payload?.message || 'تعذر تحميل تفاصيل الشكوى'
      })

      .addCase(updateComplaint.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(updateComplaint.fulfilled, (state, action) => {
        state.submitting = false
        const updated = action.payload
        if (updated?.id) {
          state.items = state.items.map((item) =>
            String(item.id) === String(updated.id) ? { ...item, ...updated } : item
          )
          if (
            state.currentComplaint &&
            String(state.currentComplaint.id) === String(updated.id)
          ) {
            state.currentComplaint = { ...state.currentComplaint, ...updated }
          }
        }
      })
      .addCase(updateComplaint.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر تحديث الشكوى'
      })
  },
})

export const { clearComplaintsError, clearCurrentComplaint } =
  complaintsSlice.actions

export const selectComplaints = (state) => state.complaints.items
export const selectCurrentComplaint = (state) =>
  state.complaints.currentComplaint
export const selectComplaintsPagination = (state) =>
  state.complaints.pagination
export const selectComplaintsLoading = (state) => state.complaints.loading
export const selectComplaintDetailsLoading = (state) =>
  state.complaints.detailsLoading
export const selectComplaintsSubmitting = (state) =>
  state.complaints.submitting
export const selectComplaintsError = (state) => state.complaints.error

export default complaintsSlice.reducer

