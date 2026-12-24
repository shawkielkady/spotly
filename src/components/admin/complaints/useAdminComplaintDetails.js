import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearComplaintsError,
  clearCurrentComplaint,
  fetchComplaintById,
  selectComplaintDetailsLoading,
  selectComplaintsError,
  selectComplaintsSubmitting,
  selectCurrentComplaint,
  updateComplaint,
} from '../../../data/complaints'

export function useAdminComplaintDetails(id) {
  const dispatch = useDispatch()
  const complaint = useSelector(selectCurrentComplaint)
  const loading = useSelector(selectComplaintDetailsLoading)
  const submitting = useSelector(selectComplaintsSubmitting)
  const error = useSelector(selectComplaintsError)

  const [actionMessage, setActionMessage] = useState('')
  const [validationError, setValidationError] = useState('')

  useEffect(() => {
    if (id) {
      dispatch(fetchComplaintById(id))
    }
    return () => {
      dispatch(clearCurrentComplaint())
      dispatch(clearComplaintsError())
    }
  }, [dispatch, id])

  const handleUpdate = async ({ status: nextStatus, adminNotes: nextNotes }) => {
    if (!complaint?.id) return
    setActionMessage('')
    setValidationError('')

    const payload = { id: complaint.id }
    const statusChanged = Boolean(nextStatus && nextStatus !== complaint.status)
    const trimmedNotes = String(nextNotes ?? '').trim()
    const notesChanged = trimmedNotes !== String(complaint.adminNotes ?? '').trim()

    if (statusChanged) {
      payload.status = nextStatus
    }
    if (notesChanged) {
      payload.adminNotes = trimmedNotes
    }

    if (!statusChanged && !notesChanged) {
      setValidationError('لم تقم بأي تعديل على الحالة أو الملاحظات لحفظه.')
      return
    }

    const res = await dispatch(updateComplaint(payload))
    if (updateComplaint.fulfilled.match(res)) {
      setActionMessage('تم تحديث الشكوى بنجاح.')
    }
  }

  return {
    complaint,
    loading,
    submitting,
    error: validationError || error || '',
    actionMessage,
    handleUpdate,
  }
}

