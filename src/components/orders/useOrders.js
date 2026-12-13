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

export function useOrders() {
  const dispatch = useDispatch()
  const bookings = useSelector(selectBookings)
  const pagination = useSelector(selectBookingsPagination)
  const loading = useSelector(selectBookingsLoading)
  const submitting = useSelector(selectBookingsSubmitting)
  const error = useSelector(selectBookingsError)

  const [page, setPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [cancellingId, setCancellingId] = useState(null)

  useEffect(() => {
    dispatch(fetchBookings({ page, limit: 10 }))
    return () => {
      dispatch(clearBookingsError())
    }
  }, [dispatch, page])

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

  return {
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
  }
}

