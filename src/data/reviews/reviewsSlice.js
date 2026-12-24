import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import reviewsApi from './reviewsApi'
import { normalizeReview, normalizeReviewList } from './reviewsModels'

const initialState = {
  // Admin reviews list
  items: [],
  pagination: null,
  loading: false,

  // Public space reviews
  spaceReviews: [],
  spaceReviewsPagination: null,
  spaceReviewsLoading: false,

  // Client's own reviews
  myReviews: [],
  myReviewsPagination: null,
  myReviewsLoading: false,

  submitting: false,
  error: null,
}

export const fetchSpaceReviews = createAsyncThunk(
  'reviews/fetchSpaceReviews',
  async ({ spaceId, page = 1, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await reviewsApi.getSpaceReviews(spaceId, { page, limit })
      const data = response?.data ?? response
      const list = Array.isArray(data) ? data : data?.reviews ?? []
      return {
        items: normalizeReviewList(list),
        pagination: data?.pagination ?? null,
      }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل تقييمات المساحة',
      })
    }
  }
)

export const fetchMyReviews = createAsyncThunk(
  'reviews/fetchMyReviews',
  async (params = { page: 1, limit: 10 }, { rejectWithValue }) => {
    try {
      const response = await reviewsApi.getMyReviews(params)
      const data = response?.data ?? response
      const list = Array.isArray(data) ? data : data?.reviews ?? []
      return {
        items: normalizeReviewList(list),
        pagination: data?.pagination ?? null,
      }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل تقييماتك',
      })
    }
  }
)

export const createReview = createAsyncThunk(
  'reviews/createReview',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await reviewsApi.create(payload)
      const data = response?.data ?? response
      return normalizeReview(data?.review ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر إرسال التقييم',
      })
    }
  }
)

export const fetchAdminReviews = createAsyncThunk(
  'reviews/fetchAdminReviews',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await reviewsApi.getAdminReviews(filters)
      const data = response?.data ?? response
      const list = Array.isArray(data) ? data : data?.reviews ?? []
      return {
        items: normalizeReviewList(list),
        pagination: data?.pagination ?? null,
      }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل التقييمات',
      })
    }
  }
)

export const toggleReviewVisibility = createAsyncThunk(
  'reviews/toggleReviewVisibility',
  async ({ reviewId, isVisible }, { rejectWithValue }) => {
    try {
      const response = await reviewsApi.updateVisibility(reviewId, isVisible)
      const data = response?.data ?? response
      return (
        normalizeReview(data?.review ?? data) ?? {
          id: reviewId,
          isVisible: Boolean(isVisible),
          visibility: isVisible ? 'visible' : 'hidden',
        }
      )
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحديث حالة ظهور التقييم',
      })
    }
  }
)

export const deleteReview = createAsyncThunk(
  'reviews/deleteReview',
  async (reviewId, { rejectWithValue }) => {
    try {
      await reviewsApi.deleteReview(reviewId)
      return reviewId
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر حذف التقييم',
      })
    }
  }
)

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    clearReviewsError: (state) => {
      state.error = null
    },
    clearSpaceReviews: (state) => {
      state.spaceReviews = []
      state.spaceReviewsPagination = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSpaceReviews.pending, (state) => {
        state.spaceReviewsLoading = true
      })
      .addCase(fetchSpaceReviews.fulfilled, (state, action) => {
        state.spaceReviewsLoading = false
        state.spaceReviews = action.payload.items
        state.spaceReviewsPagination = action.payload.pagination
      })
      .addCase(fetchSpaceReviews.rejected, (state) => {
        state.spaceReviewsLoading = false
        state.spaceReviews = []
      })

      .addCase(fetchMyReviews.pending, (state) => {
        state.myReviewsLoading = true
        state.error = null
      })
      .addCase(fetchMyReviews.fulfilled, (state, action) => {
        state.myReviewsLoading = false
        state.myReviews = action.payload.items
        state.myReviewsPagination = action.payload.pagination
      })
      .addCase(fetchMyReviews.rejected, (state, action) => {
        state.myReviewsLoading = false
        state.error = action.payload?.message || 'تعذر تحميل تقييماتك'
      })

      .addCase(createReview.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(createReview.fulfilled, (state, action) => {
        state.submitting = false
        if (action.payload) {
          state.myReviews = [action.payload, ...state.myReviews]
          state.spaceReviews = [action.payload, ...state.spaceReviews]
        }
      })
      .addCase(createReview.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر إرسال التقييم'
      })

      .addCase(fetchAdminReviews.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAdminReviews.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items
        state.pagination = action.payload.pagination
      })
      .addCase(fetchAdminReviews.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'تعذر تحميل التقييمات'
      })

      .addCase(toggleReviewVisibility.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(toggleReviewVisibility.fulfilled, (state, action) => {
        state.submitting = false
        const updated = action.payload
        if (updated?.id) {
          state.items = state.items.map((item) =>
            String(item.id) === String(updated.id)
              ? { ...item, ...updated }
              : item
          )
        }
      })
      .addCase(toggleReviewVisibility.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر تحديث حالة ظهور التقييم'
      })

      .addCase(deleteReview.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(deleteReview.fulfilled, (state, action) => {
        state.submitting = false
        const deletedId = action.payload
        state.items = state.items.filter(
          (item) => String(item.id) !== String(deletedId)
        )
        if (state.pagination && typeof state.pagination.total === 'number') {
          state.pagination = {
            ...state.pagination,
            total: Math.max(0, state.pagination.total - 1),
          }
        }
      })
      .addCase(deleteReview.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر حذف التقييم'
      })
  },
})

export const { clearReviewsError, clearSpaceReviews } = reviewsSlice.actions

export const selectAdminReviews = (state) => state.reviews.items
export const selectAdminReviewsPagination = (state) => state.reviews.pagination
export const selectAdminReviewsLoading = (state) => state.reviews.loading
export const selectSpaceReviews = (state) => state.reviews.spaceReviews
export const selectSpaceReviewsPagination = (state) =>
  state.reviews.spaceReviewsPagination
export const selectSpaceReviewsLoading = (state) =>
  state.reviews.spaceReviewsLoading
export const selectMyReviews = (state) => state.reviews.myReviews
export const selectMyReviewsPagination = (state) =>
  state.reviews.myReviewsPagination
export const selectMyReviewsLoading = (state) => state.reviews.myReviewsLoading
export const selectReviewsSubmitting = (state) => state.reviews.submitting
export const selectReviewsError = (state) => state.reviews.error

export default reviewsSlice.reducer

