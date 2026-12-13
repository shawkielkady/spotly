import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import paymentsApi from './paymentsApi'
import { normalizePayment, normalizePaymentList } from './paymentsModels'

const initialState = {
  items: [],
  currentPayment: null,
  pagination: null,
  loading: false,
  detailsLoading: false,
  submitting: false,
  error: null,
}

export const uploadPaymentReceipt = createAsyncThunk(
  'payments/uploadPaymentReceipt',
  async ({ bookingId, data: formData }, { rejectWithValue }) => {
    try {
      const response = await paymentsApi.uploadReceipt(bookingId, formData)
      const data = response?.data ?? response
      return normalizePayment(data?.payment ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر رفع إيصال الدفع',
      })
    }
  }
)

export const fetchPayments = createAsyncThunk(
  'payments/fetchPayments',
  async (params, { rejectWithValue }) => {
    try {
      const response = await paymentsApi.getAll(params)
      const data = response?.data ?? response
      const list = Array.isArray(data) ? data : data?.payments ?? []
      return {
        items: normalizePaymentList(list),
        pagination: data?.pagination ?? null,
      }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل المدفوعات',
      })
    }
  }
)

export const fetchPaymentById = createAsyncThunk(
  'payments/fetchPaymentById',
  async (paymentId, { rejectWithValue }) => {
    try {
      const response = await paymentsApi.getById(paymentId)
      const data = response?.data ?? response
      return normalizePayment(data?.payment ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل تفاصيل الدفع',
      })
    }
  }
)

export const verifyPayment = createAsyncThunk(
  'payments/verifyPayment',
  async (paymentId, { rejectWithValue }) => {
    try {
      const response = await paymentsApi.verify(paymentId)
      const data = response?.data ?? response
      return (
        normalizePayment(data?.payment ?? data) ?? {
          id: paymentId,
          status: 'verified',
        }
      )
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تأكيد الدفع',
      })
    }
  }
)

export const rejectPayment = createAsyncThunk(
  'payments/rejectPayment',
  async ({ id, reason }, { rejectWithValue }) => {
    try {
      const response = await paymentsApi.reject(id, reason)
      const data = response?.data ?? response
      return (
        normalizePayment(data?.payment ?? data) ?? {
          id,
          status: 'rejected',
          rejectionReason: reason,
        }
      )
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر رفض الإيصال',
      })
    }
  }
)

const paymentsSlice = createSlice({
  name: 'payments',
  initialState,
  reducers: {
    clearPaymentsError: (state) => {
      state.error = null
    },
    clearCurrentPayment: (state) => {
      state.currentPayment = null
    },
  },
  extraReducers: (builder) => {
    const applyPaymentUpdate = (state, action) => {
      const updated = action.payload
      if (!updated) return
      const idx = state.items.findIndex((p) => p.id === updated.id)
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...updated }
      }
      if (state.currentPayment?.id === updated.id) {
        state.currentPayment = { ...state.currentPayment, ...updated }
      }
    }

    builder
      .addCase(uploadPaymentReceipt.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(uploadPaymentReceipt.fulfilled, (state, action) => {
        state.submitting = false
        if (action.payload) {
          state.items.unshift(action.payload)
          state.currentPayment = action.payload
        }
      })
      .addCase(uploadPaymentReceipt.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر رفع إيصال الدفع'
      })

      .addCase(fetchPayments.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchPayments.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items
        state.pagination = action.payload.pagination
      })
      .addCase(fetchPayments.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'تعذر تحميل المدفوعات'
      })

      .addCase(fetchPaymentById.pending, (state) => {
        state.detailsLoading = true
        state.error = null
      })
      .addCase(fetchPaymentById.fulfilled, (state, action) => {
        state.detailsLoading = false
        state.currentPayment = action.payload
      })
      .addCase(fetchPaymentById.rejected, (state, action) => {
        state.detailsLoading = false
        state.error = action.payload?.message || 'تعذر تحميل تفاصيل الدفع'
      })

      .addCase(verifyPayment.fulfilled, applyPaymentUpdate)
      .addCase(verifyPayment.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر تأكيد الدفع'
      })
      .addCase(rejectPayment.fulfilled, applyPaymentUpdate)
      .addCase(rejectPayment.rejected, (state, action) => {
        state.error = action.payload?.message || 'تعذر رفض الإيصال'
      })
  },
})

export const { clearPaymentsError, clearCurrentPayment } = paymentsSlice.actions

export const selectPayments = (state) => state.payments.items
export const selectCurrentPayment = (state) => state.payments.currentPayment
export const selectPaymentsPagination = (state) => state.payments.pagination
export const selectPaymentsLoading = (state) => state.payments.loading
export const selectPaymentDetailsLoading = (state) =>
  state.payments.detailsLoading
export const selectPaymentsSubmitting = (state) => state.payments.submitting
export const selectPaymentsError = (state) => state.payments.error

export default paymentsSlice.reducer

