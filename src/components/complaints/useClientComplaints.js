import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import {
  clearComplaintsError,
  clearCurrentComplaint,
  createComplaint,
  fetchComplaintById,
  fetchComplaints,
  selectComplaintDetailsLoading,
  selectComplaints,
  selectComplaintsError,
  selectComplaintsLoading,
  selectComplaintsPagination,
  selectComplaintsSubmitting,
  selectCurrentComplaint,
} from '../../data/complaints'
import {
  fetchBookings,
  selectBookings,
  selectBookingsLoading,
} from '../../data/bookings'

export function useClientComplaints() {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()

  const prefilledBookingId = searchParams.get('bookingId') || ''
  const prefilledBookingCode = searchParams.get('bookingCode') || ''
  const prefilledSpaceTitle = searchParams.get('spaceTitle') || ''

  const complaints = useSelector(selectComplaints)
  const currentComplaint = useSelector(selectCurrentComplaint)
  const pagination = useSelector(selectComplaintsPagination)
  const loading = useSelector(selectComplaintsLoading)
  const detailsLoading = useSelector(selectComplaintDetailsLoading)
  const submitting = useSelector(selectComplaintsSubmitting)
  const error = useSelector(selectComplaintsError)

  const bookings = useSelector(selectBookings)
  const bookingsLoading = useSelector(selectBookingsLoading)

  const [page, setPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(Boolean(prefilledBookingId))
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [fallbackComplaint, setFallbackComplaint] = useState(null)
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    dispatch(fetchComplaints({ page, limit: 10, status: statusFilter }))
  }, [dispatch, page, statusFilter])

  useEffect(() => {
    dispatch(fetchBookings({ page: 1, limit: 50 }))
    return () => {
      dispatch(clearComplaintsError())
      dispatch(clearCurrentComplaint())
    }
  }, [dispatch])

  const availableBookings = useMemo(() => {
    if (!prefilledBookingId) return bookings
    const exists = bookings.some(
      (b) => String(b.id) === String(prefilledBookingId)
    )
    if (exists) return bookings
    return [
      {
        id: prefilledBookingId,
        code: prefilledBookingCode || prefilledBookingId.slice(-6).toUpperCase(),
        spaceTitle: prefilledSpaceTitle || 'المساحة المحجوزة',
        startDate: '',
        endDate: '',
      },
      ...bookings,
    ]
  }, [bookings, prefilledBookingId, prefilledBookingCode, prefilledSpaceTitle])

  const filteredComplaints = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return complaints
    return complaints.filter(
      (c) =>
        String(c.title || '').toLowerCase().includes(q) ||
        String(c.code || '').toLowerCase().includes(q) ||
        String(c.booking?.code || '').toLowerCase().includes(q) ||
        String(c.booking?.spaceTitle || '').toLowerCase().includes(q)
    )
  }, [complaints, search])

  const handleStatusChange = (nextStatus) => {
    setStatusFilter(nextStatus)
    setPage(1)
  }

  const handleCreateComplaint = async ({
    booking,
    phone,
    title,
    description,
  }) => {
    setSuccessMessage('')
    const res = await dispatch(
      createComplaint({
        phone,
        title,
        description,
        booking: booking?.id || undefined,
      })
    )
    if (createComplaint.fulfilled.match(res)) {
      setIsFormOpen(false)
      setSuccessMessage('تم إرسال شكواك بنجاح وجاري مراجعتها من فريق دعم Spotly.')
      if (statusFilter !== 'all' && statusFilter !== 'pending') {
        setStatusFilter('all')
        setPage(1)
      }
      return true
    }
    return false
  }

  const handleViewDetails = (complaint) => {
    if (!complaint?.id) return
    setFallbackComplaint(complaint)
    setIsModalOpen(true)
    dispatch(fetchComplaintById(complaint.id))
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setFallbackComplaint(null)
    dispatch(clearCurrentComplaint())
  }

  return {
    complaints,
    filteredComplaints,
    availableBookings,
    prefilledBookingId,
    pagination,
    loading,
    bookingsLoading,
    detailsLoading,
    submitting,
    error,
    page,
    setPage,
    statusFilter,
    handleStatusChange,
    search,
    setSearch,
    isFormOpen,
    setIsFormOpen,
    isModalOpen,
    selectedComplaint: isModalOpen ? currentComplaint || fallbackComplaint : null,
    successMessage,
    setSuccessMessage,
    handleCreateComplaint,
    handleViewDetails,
    handleCloseModal,
  }
}

