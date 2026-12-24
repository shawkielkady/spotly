import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearReviewsError,
  deleteReview,
  fetchAdminReviews,
  selectAdminReviews,
  selectAdminReviewsLoading,
  selectAdminReviewsPagination,
  selectReviewsError,
  selectReviewsSubmitting,
  toggleReviewVisibility,
} from '../../../data/reviews'

export function useAdminReviews() {
  const dispatch = useDispatch()
  const reviews = useSelector(selectAdminReviews)
  const pagination = useSelector(selectAdminReviewsPagination)
  const loading = useSelector(selectAdminReviewsLoading)
  const submitting = useSelector(selectReviewsSubmitting)
  const error = useSelector(selectReviewsError)

  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [ratingFilter, setRatingFilter] = useState('all')
  const [visibilityFilter, setVisibilityFilter] = useState('all')
  const [selectedReviewId, setSelectedReviewId] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [togglingId, setTogglingId] = useState(null)

  useEffect(() => {
    dispatch(
      fetchAdminReviews({
        page,
        limit: 10,
        rating: ratingFilter,
        visibility: visibilityFilter,
      })
    )
    return () => {
      dispatch(clearReviewsError())
    }
  }, [dispatch, page, ratingFilter, visibilityFilter])

  const filteredReviews = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return reviews
    return reviews.filter(
      (r) =>
        String(r.clientName || '').toLowerCase().includes(q) ||
        String(r.spaceTitle || '').toLowerCase().includes(q) ||
        String(r.comment || '').toLowerCase().includes(q)
    )
  }, [reviews, search])

  const selectedReview = useMemo(
    () => reviews.find((r) => String(r.id) === String(selectedReviewId)) || null,
    [reviews, selectedReviewId]
  )

  const handleRatingChange = (val) => {
    setRatingFilter(val)
    setPage(1)
  }

  const handleVisibilityChange = (val) => {
    setVisibilityFilter(val)
    setPage(1)
  }

  const handleReset = () => {
    setSearch('')
    setRatingFilter('all')
    setVisibilityFilter('all')
    setPage(1)
  }

  const handleToggleVisibility = async (review) => {
    if (!review?.id) return
    setTogglingId(review.id)
    await dispatch(
      toggleReviewVisibility({
        reviewId: review.id,
        isVisible: !review.isVisible,
      })
    )
    setTogglingId(null)
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget?.id) return
    const targetId = deleteTarget.id
    const res = await dispatch(deleteReview(targetId))
    if (deleteReview.fulfilled.match(res)) {
      if (String(selectedReviewId) === String(targetId)) {
        setSelectedReviewId(null)
      }
      setDeleteTarget(null)
    }
  }

  const refresh = () => {
    dispatch(
      fetchAdminReviews({
        page,
        limit: 10,
        rating: ratingFilter,
        visibility: visibilityFilter,
      })
    )
  }

  return {
    reviews,
    filteredReviews,
    pagination,
    loading,
    submitting,
    togglingId,
    error,
    page,
    setPage,
    search,
    setSearch,
    ratingFilter,
    handleRatingChange,
    visibilityFilter,
    handleVisibilityChange,
    handleReset,
    selectedReview,
    openReviewDetails: (review) => setSelectedReviewId(review?.id ?? null),
    closeReviewDetails: () => setSelectedReviewId(null),
    deleteTarget,
    setDeleteTarget,
    handleToggleVisibility,
    handleConfirmDelete,
    refresh,
  }
}

