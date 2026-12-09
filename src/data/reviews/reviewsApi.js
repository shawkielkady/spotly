import apiClient from '../apiClient'

export const reviewsApi = {
  getSpaceReviews: (spaceId, params) =>
    apiClient.get(`/reviews/spaces/${spaceId}`, { params }),

  create: (data) => apiClient.post('/reviews', data),

  getMyReviews: (params) => apiClient.get('/reviews/my-reviews', { params }),
}

export default reviewsApi

