import apiClient from '../apiClient'
import {
  buildAdminReviewsQueryParams,
  buildCreateReviewPayload,
} from './reviewsModels'

export const reviewsApi = {
  getSpaceReviews: (spaceId, params = { page: 1, limit: 10 }) =>
    apiClient.get(`/reviews/spaces/${spaceId}`, {
      params: { page: params.page ?? 1, limit: params.limit ?? 10 },
    }),

  create: (data) => apiClient.post('/reviews', buildCreateReviewPayload(data)),

  getMyReviews: (params = { page: 1, limit: 10 }) =>
    apiClient.get('/reviews/my-reviews', {
      params: { page: params.page ?? 1, limit: params.limit ?? 10 },
    }),

  getAdminReviews: (filters = {}) =>
    apiClient.get('/reviews', {
      params: buildAdminReviewsQueryParams(filters),
    }),

  updateVisibility: (reviewId, isVisible) =>
    apiClient.patch(`/reviews/${reviewId}/visibility`, {
      is_visible: Boolean(isVisible),
    }),

  deleteReview: (reviewId) => apiClient.delete(`/reviews/${reviewId}`),
}

export default reviewsApi
