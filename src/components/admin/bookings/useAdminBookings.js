import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearBookingsError,
  fetchBookings,
  selectBookings,
  selectBookingsError,
  selectBookingsLoading,
  selectBookingsPagination,
} from '../../../data/bookings'

export function useAdminBookings() {
  const dispatch = useDispatch()
  const bookings = useSelector(selectBookings)
  const pagination = useSelector(selectBookingsPagination)
  const loading = useSelector(selectBookingsLoading)
  const error = useSelector(selectBookingsError)

  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  useEffect(() => {
    dispatch(fetchBookings({ page, limit: 10 }))
    return () => {
      dispatch(clearBookingsError())
    }
  }, [dispatch, page])

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase()
    return bookings
      .filter((b) => {
        if (
          q &&
          !String(b.code || '').toLowerCase().includes(q) &&
          !String(b.clientName || '').toLowerCase().includes(q) &&
          !String(b.spaceTitle || '').toLowerCase().includes(q)
        ) {
          return false
        }
        if (statusFilter !== 'all' && b.status !== statusFilter) return false
        if (dateFilter && b.startDate < dateFilter) return false
        return true
      })
      .sort((a, b) => {
        if (sortBy === 'total_desc') return b.total - a.total
        if (sortBy === 'total_asc') return a.total - b.total
        return String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
      })
  }, [bookings, search, statusFilter, dateFilter, sortBy])

  const refresh = () => {
    dispatch(fetchBookings({ page, limit: 10 }))
  }

  return {
    bookings,
    filteredBookings,
    pagination,
    loading,
    error,
    page,
    setPage,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    dateFilter,
    setDateFilter,
    sortBy,
    setSortBy,
    refresh,
  }
}

