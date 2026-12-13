import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import bookingsApi from './bookingsApi'
import { normalizeBooking, normalizeBookingList } from './bookingsModels'

const initialState = {
  items: [],
  currentBooking: null,
  pagination: null,
  loading: false,
  detailsLoading: false,
  submitting: false,
  error: null,
}

export const createBooking = createAsyncThunk(
  'bookings/createBooking',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await bookingsApi.create(payload)
      const data = response?.data ?? response
      return normalizeBooking(data?.booking ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر إنشاء طلب الحجز',
      })
    }
  }
)

export const fetchBookings = createAsyncThunk(
  'bookings/fetchBookings',
  async (params, { rejectWithValue }) => {
    try {
      const response = await bookingsApi.getAll(params)
      const data = response?.data ?? response
      const list = Array.isArray(data) ? data : data?.bookings ?? []
      return {
        items: normalizeBookingList(list),
        pagination: data?.pagination ?? null,
      }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل الحجوزات',
      })
    }
  }
)

export const fetchBookingById = createAsyncThunk(
  'bookings/fetchBookingById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await bookingsApi.getById(id)
      const data = response?.data ?? response
      return normalizeBooking(data?.booking ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل تفاصيل الحجز',
      })
    }
  }
)

export const approveBooking = createAsyncThunk(
  'bookings/approveBooking',
  async (id, { rejectWithValue }) => {
    try {
      const response = await bookingsApi.approve(id)
      const data = response?.data ?? response
      return normalizeBooking(data?.booking ?? data) ?? { id, status: 'approved' }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر اعتماد الحجز',
      })
    }
  }
)

export const rejectBooking = createAsyncThunk(
  'bookings/rejectBooking',
  async ({ id, reason }, { rejectWithValue }) => {
    try {
      const response = await bookingsApi.reject(id, reason)
      const data = response?.data ?? response
      return (
        normalizeBooking(data?.booking ?? data) ?? {
          id,
          status: 'rejected',
          rejectionReason: reason,
        }
      )
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر رفض الحجز',
      })
    }
  }
)

export const cancelBooking = createAsyncThunk(
  'bookings/cancelBooking',
  async (id, { rejectWithValue }) => {
    try {
      const response = await bookingsApi.cancel(id)
      const data = response?.data ?? response
      return normalizeBooking(data?.booking ?? data) ?? { id, status: 'cancelled' }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر إلغاء الحجز',
      })
    }
  }
)

export const completeBooking = createAsyncThunk(
  'bookings/completeBooking',
  async (id, { rejectWithValue }) => {
    try {
      const response = await bookingsApi.complete(id)
      const data = response?.data ?? response
      return normalizeBooking(data?.booking ?? data) ?? { id, status: 'completed' }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر إتمام الحجز',
      })
    }
  }
)

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    clearBookingsError: (state) => {
      state.error = null
    },
    clearCurrentBooking: (state) => {
      state.currentBooking = null
    },
  },
  extraReducers: (builder) => {
    const applyBookingUpdate = (state, action) => {
      const updated = action.payload
      if (!updated) return
      const idx = state.items.findIndex((b) => b.id === updated.id)
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...updated }
      }
      if (state.currentBooking?.id === updated.id) {
        state.currentBooking = { ...state.currentBooking, ...updated }
      }
    }

    builder
      .addCase(createBooking.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.submitting = false
        if (action.payload) {
          state.items.unshift(action.payload)
          state.currentBooking = action.payload
        }
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر إنشاء طلب الحجز'
      })

      .addCase(fetchBookings.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items
        state.pagination = action.payload.pagination
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'تعذر تحميل الحجوزات'
      })

      .addCase(fetchBookingById.pending, (state) => {
        state.detailsLoading = true
        state.error = null
      })
      .addCase(fetchBookingById.fulfilled, (state, action) => {
        state.detailsLoading = false
        state.currentBooking = action.payload
      })
      .addCase(fetchBookingById.rejected, (state, action) => {
        state.detailsLoading = false
        state.error = action.payload?.message || 'تعذر تحميل تفاصيل الحجز'
      })

      .addCase(approveBooking.fulfilled, applyBookingUpdate)
      .addCase(approveBooking.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر اعتماد الحجز'
      })
      .addCase(rejectBooking.fulfilled, applyBookingUpdate)
      .addCase(rejectBooking.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر رفض الحجز'
      })
      .addCase(cancelBooking.fulfilled, applyBookingUpdate)
      .addCase(cancelBooking.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر إلغاء الحجز'
      })
      .addCase(completeBooking.fulfilled, applyBookingUpdate)
      .addCase(completeBooking.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر إتمام الحجز'
      })
  },
})

export const { clearBookingsError, clearCurrentBooking } = bookingsSlice.actions

export const selectBookings = (state) => state.bookings.items
export const selectCurrentBooking = (state) => state.bookings.currentBooking
export const selectBookingsPagination = (state) => state.bookings.pagination
export const selectBookingsLoading = (state) => state.bookings.loading
export const selectBookingDetailsLoading = (state) => state.bookings.detailsLoading
export const selectBookingsSubmitting = (state) => state.bookings.submitting
export const selectBookingsError = (state) => state.bookings.error

export default bookingsSlice.reducer

