import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import apiClient from '../../data/apiClient'
import { selectIsAuthenticated } from '../../data/auth'
import { selectSettings } from '../../data/settings'
import { fetchBookings, selectBookings } from '../../data/bookings'
import {
  clearReviewsError,
  clearSpaceReviews,
  createReview,
  fetchMyReviews,
  fetchSpaceReviews,
  selectMyReviews,
  selectReviewsError,
  selectReviewsSubmitting,
  selectSpaceReviews,
  selectSpaceReviewsLoading,
  selectSpaceReviewsPagination,
} from '../../data/reviews'
import {
  clearCurrentSpace,
  clearSpacesError,
  fetchSpaceById,
  selectCurrentSpace,
  selectSpaceDetailsLoading,
  selectSpacesError,
} from '../../data/spaces'

export default function useSpaceDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const space = useSelector(selectCurrentSpace)
  const loading = useSelector(selectSpaceDetailsLoading)
  const error = useSelector(selectSpacesError)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const settings = useSelector(selectSettings)

  const reviews = useSelector(selectSpaceReviews)
  const reviewsPagination = useSelector(selectSpaceReviewsPagination)
  const reviewsLoading = useSelector(selectSpaceReviewsLoading)
  const reviewSubmitting = useSelector(selectReviewsSubmitting)
  const reviewError = useSelector(selectReviewsError)
  const myReviews = useSelector(selectMyReviews)
  const bookings = useSelector(selectBookings)

  const [reviewsPage, setReviewsPage] = useState(1)
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)
  const [reviewSuccess, setReviewSuccess] = useState('')
  const [isFavorited, setIsFavorited] = useState(false)
  const [favoriteLoading, setFavoriteLoading] = useState(false)
  const [copiedShare, setCopiedShare] = useState(false)

  useEffect(() => {
    if (!id) return
    dispatch(fetchSpaceById(id))

    return () => {
      dispatch(clearCurrentSpace())
      dispatch(clearSpacesError())
      dispatch(clearSpaceReviews())
      dispatch(clearReviewsError())
    }
  }, [dispatch, id])

  useEffect(() => {
    if (!id) return
    dispatch(fetchSpaceReviews({ spaceId: id, page: reviewsPage, limit: 10 }))
  }, [dispatch, id, reviewsPage])

  useEffect(() => {
    if (!isAuthenticated) return
    dispatch(fetchBookings({ page: 1, limit: 50 }))
    dispatch(fetchMyReviews({ page: 1, limit: 50 }))
  }, [dispatch, isAuthenticated])

  const eligibleBookings = useMemo(() => {
    if (!id) return []
    const reviewedIds = new Set(
      myReviews.map((r) => String(r.bookingId || '')).filter(Boolean)
    )
    return bookings.filter(
      (b) =>
        String(b.spaceId) === String(id) &&
        b.status === 'completed' &&
        !reviewedIds.has(String(b.id))
    )
  }, [bookings, myReviews, id])

  const handleOpenReviewModal = () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    setReviewSuccess('')
    dispatch(clearReviewsError())
    setIsReviewModalOpen(true)
  }

  const handleCloseReviewModal = () => {
    setIsReviewModalOpen(false)
    dispatch(clearReviewsError())
  }

  const handleSubmitReview = async ({ bookingId, rating, comment }) => {
    const res = await dispatch(createReview({ bookingId, rating, comment }))
    if (createReview.fulfilled.match(res)) {
      setReviewSuccess('شكراً لك! تم نشر تقييمك بنجاح.')
      setReviewsPage(1)
      if (id) {
        dispatch(fetchSpaceById(id))
        dispatch(fetchSpaceReviews({ spaceId: id, page: 1, limit: 10 }))
      }
      dispatch(fetchMyReviews({ page: 1, limit: 50 }))
      return true
    }
    return false
  }

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    if (!space?.id || favoriteLoading) return

    setFavoriteLoading(true)
    try {
      if (isFavorited) {
        await apiClient.delete(`/favorites/${space.id}`)
        setIsFavorited(false)
      } else {
        await apiClient.post(`/favorites/${space.id}`)
        setIsFavorited(true)
      }
    } catch {
      // Handled gracefully
    } finally {
      setFavoriteLoading(false)
    }
  }

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopiedShare(true)
      setTimeout(() => setCopiedShare(false), 2000)
    } catch {
      // Clipboard not available
    }
  }

  return {
    space,
    loading,
    error,
    settings,
    reviews,
    reviewsPagination,
    reviewsLoading,
    reviewsPage,
    setReviewsPage,
    eligibleBookings,
    isReviewModalOpen,
    reviewSubmitting,
    reviewError,
    reviewSuccess,
    handleOpenReviewModal,
    handleCloseReviewModal,
    handleSubmitReview,
    isFavorited,
    favoriteLoading,
    copiedShare,
    handleToggleFavorite,
    handleShare,
  }
}
