import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearCurrentPayment,
  clearPaymentsError,
  fetchPaymentById,
  rejectPayment,
  selectCurrentPayment,
  selectPaymentDetailsLoading,
  selectPaymentsError,
  selectPaymentsSubmitting,
  verifyPayment,
} from '../../../data/payments'

export function useAdminPaymentDetails(id) {
  const dispatch = useDispatch()
  const payment = useSelector(selectCurrentPayment)
  const loading = useSelector(selectPaymentDetailsLoading)
  const submitting = useSelector(selectPaymentsSubmitting)
  const error = useSelector(selectPaymentsError)

  const [isRejectOpen, setIsRejectOpen] = useState(false)
  const [reasonDraft, setReasonDraft] = useState('')
  const [actionMessage, setActionMessage] = useState('')

  useEffect(() => {
    if (id) {
      dispatch(fetchPaymentById(id))
    }
    return () => {
      dispatch(clearCurrentPayment())
      dispatch(clearPaymentsError())
    }
  }, [dispatch, id])

  const handleVerify = async () => {
    if (!payment?.id) return
    setActionMessage('')
    const res = await dispatch(verifyPayment(payment.id))
    if (verifyPayment.fulfilled.match(res)) {
      setActionMessage('تم التحقق المالي وتأكيد الدفع بنجاح.')
    }
  }

  const handleRejectConfirm = async () => {
    if (!payment?.id) return
    setActionMessage('')
    const reason = reasonDraft.trim() || 'تعذر التحقق من الإيصال المرفق.'
    const res = await dispatch(
      rejectPayment({ id: payment.id, reason })
    )
    if (rejectPayment.fulfilled.match(res)) {
      setReasonDraft('')
      setIsRejectOpen(false)
      setActionMessage('تم رفض إيصال الدفع.')
    }
  }

  return {
    payment,
    loading,
    submitting,
    error,
    actionMessage,
    isRejectOpen,
    setIsRejectOpen,
    reasonDraft,
    setReasonDraft,
    handleVerify,
    handleRejectConfirm,
  }
}

