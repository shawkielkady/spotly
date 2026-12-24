import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  cancelBooking,
  clearBookingsError,
  fetchBookings,
  selectBookings,
  selectBookingsError,
  selectBookingsLoading,
  selectBookingsPagination,
  selectBookingsSubmitting,
} from '../../data/bookings'
import {
  clearReviewsError,
  createReview,
  fetchMyReviews,
  selectMyReviews,
  selectMyReviewsLoading,
  selectMyReviewsPagination,
  selectReviewsError,
  selectReviewsSubmitting,
} from '../../data/reviews'

export function useOrders() {
  const dispatch = useDispatch()
  const bookings = useSelector(selectBookings)
  const pagination = useSelector(selectBookingsPagination)
  const loading = useSelector(selectBookingsLoading)
  const submitting = useSelector(selectBookingsSubmitting)
  const error = useSelector(selectBookingsError)

  const myReviews = useSelector(selectMyReviews)
  const myReviewsPagination = useSelector(selectMyReviewsPagination)
  const myReviewsLoading = useSelector(selectMyReviewsLoading)
  const reviewSubmitting = useSelector(selectReviewsSubmitting)
  const reviewError = useSelector(selectReviewsError)

  const [activeTab, setActiveTab] = useState('bookings')
  const [page, setPage] = useState(1)
  const [reviewsPage, setReviewsPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [cancellingId, setCancellingId] = useState(null)
  const [reviewTargetBooking, setReviewTargetBooking] = useState(null)
  const [reviewSuccess, setReviewSuccess] = useState('')

  useEffect(() => {
    dispatch(fetchBookings({ page, limit: 10 }))
    return () => {
      dispatch(clearBookingsError())
    }
  }, [dispatch, page])

  useEffect(() => {
    dispatch(fetchMyReviews({ page: reviewsPage, limit: 10 }))
    return () => {
      dispatch(clearReviewsError())
    }
  }, [dispatch, reviewsPage])

  const reviewedBookingIds = useMemo(() => {
    const ids = new Set()
    for (const r of myReviews) {
      if (r.bookingId) ids.add(String(r.bookingId))
    }
    return ids
  }, [myReviews])

  const counts = useMemo(() => {
    const initial = {
      all: bookings.length,
      pending: 0,
      approved: 0,
      completed: 0,
      cancelled: 0,
      rejected: 0,
    }
    for (const item of bookings) {
      if (item.status in initial) {
        initial[item.status] += 1
      }
    }
    return initial
  }, [bookings])

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase()
    return bookings.filter((order) => {
      if (statusFilter !== 'all' && order.status !== statusFilter) return false
      if (
        q &&
        !String(order.code || '').toLowerCase().includes(q) &&
        !String(order.spaceTitle || '').toLowerCase().includes(q)
      ) {
        return false
      }
      return true
    })
  }, [bookings, statusFilter, search])

  const handleCancel = async (bookingId) => {
    if (!bookingId) return
    setCancellingId(bookingId)
    await dispatch(cancelBooking(bookingId))
    setCancellingId(null)
  }

  const handleOpenReview = (booking) => {
    setReviewSuccess('')
    dispatch(clearReviewsError())
    setReviewTargetBooking(booking)
  }

  const handleCloseReview = () => {
    setReviewTargetBooking(null)
    dispatch(clearReviewsError())
  }

  const handleSubmitReview = async ({ bookingId, rating, comment }) => {
    const res = await dispatch(createReview({ bookingId, rating, comment }))
    if (createReview.fulfilled.match(res)) {
      setReviewSuccess('شكراً لك! تم نشر تقييمك بنجاح.')
      dispatch(fetchMyReviews({ page: 1, limit: 10 }))
      setReviewsPage(1)
      return true
    }
    return false
  }

  return {
    activeTab,
    setActiveTab,
    bookings,
    filteredOrders,
    counts,
    pagination,
    loading,
    submitting,
    cancellingId,
    error,
    page,
    setPage,
    statusFilter,
    setStatusFilter,
    search,
    setSearch,
    handleCancel,
    myReviews,
    myReviewsPagination,
    myReviewsLoading,
    reviewsPage,
    setReviewsPage,
    reviewedBookingIds,
    reviewTargetBooking,
    reviewSubmitting,
    reviewError,
    reviewSuccess,
    handleOpenReview,
    handleCloseReview,
    handleSubmitReview,
  }
}
