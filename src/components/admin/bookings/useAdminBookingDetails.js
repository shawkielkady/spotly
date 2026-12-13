import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  approveBooking,
  clearBookingsError,
  clearCurrentBooking,
  completeBooking,
  fetchBookingById,
  rejectBooking,
  selectBookingDetailsLoading,
  selectBookingsError,
  selectBookingsSubmitting,
  selectCurrentBooking,
} from '../../../data/bookings'

export function useAdminBookingDetails(id) {
  const dispatch = useDispatch()
  const booking = useSelector(selectCurrentBooking)
  const loading = useSelector(selectBookingDetailsLoading)
  const submitting = useSelector(selectBookingsSubmitting)
  const error = useSelector(selectBookingsError)

  const [isRejectOpen, setIsRejectOpen] = useState(false)
  const [reasonDraft, setReasonDraft] = useState('')
  const [actionMessage, setActionMessage] = useState('')

  useEffect(() => {
    if (id) {
      dispatch(fetchBookingById(id))
    }
    return () => {
      dispatch(clearCurrentBooking())
      dispatch(clearBookingsError())
    }
  }, [dispatch, id])

  const handleApprove = async () => {
    if (!booking?.id) return
    setActionMessage('')
    const res = await dispatch(approveBooking(booking.id))
    if (approveBooking.fulfilled.match(res)) {
      setActionMessage('تم اعتماد الحجز بنجاح.')
    }
  }

  const handleRejectConfirm = async () => {
    if (!booking?.id) return
    setActionMessage('')
    const reason = reasonDraft.trim() || 'تم الرفض من قبل الإدارة.'
    const res = await dispatch(
      rejectBooking({ id: booking.id, reason })
    )
    if (rejectBooking.fulfilled.match(res)) {
      setReasonDraft('')
      setIsRejectOpen(false)
      setActionMessage('تم رفض طلب الحجز.')
    }
  }

  const handleComplete = async () => {
    if (!booking?.id) return
    setActionMessage('')
    const res = await dispatch(completeBooking(booking.id))
    if (completeBooking.fulfilled.match(res)) {
      setActionMessage('تم تحديد الحجز كمكتمل.')
    }
  }

  return {
    booking,
    loading,
    submitting,
    error,
    actionMessage,
    isRejectOpen,
    setIsRejectOpen,
    reasonDraft,
    setReasonDraft,
    handleApprove,
    handleRejectConfirm,
    handleComplete,
  }
}

