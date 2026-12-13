import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  clearBookingsError,
  clearCurrentBooking,
  createBooking,
  fetchBookingById,
  selectBookingDetailsLoading,
  selectBookingsError,
  selectBookingsSubmitting,
  selectCurrentBooking,
} from '../../data/bookings'
import {
  buildReceiptFormData,
  clearPaymentsError,
  selectPaymentsError,
  selectPaymentsSubmitting,
  uploadPaymentReceipt,
} from '../../data/payments'
import { selectSettings } from '../../data/settings'
import {
  clearCurrentSpace,
  fetchSpaceById,
  selectCurrentSpace,
  selectSpaceDetailsLoading,
} from '../../data/spaces'

function computeDays(startDate, endDate) {
  if (!startDate || !endDate) return 0
  const start = new Date(startDate)
  const end = new Date(endDate)
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0
  const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24))
  return diff > 0 ? diff : 0
}

export function useCheckout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const spaceId = searchParams.get('spaceId') || ''
  const bookingId = searchParams.get('bookingId') || ''
  const isPaymentMode = Boolean(bookingId)

  const settings = useSelector(selectSettings)
  const space = useSelector(selectCurrentSpace)
  const spaceLoading = useSelector(selectSpaceDetailsLoading)
  const booking = useSelector(selectCurrentBooking)
  const bookingLoading = useSelector(selectBookingDetailsLoading)
  const bookingSubmitting = useSelector(selectBookingsSubmitting)
  const bookingError = useSelector(selectBookingsError)
  const paymentSubmitting = useSelector(selectPaymentsSubmitting)
  const paymentError = useSelector(selectPaymentsError)

  const [startDate, setStartDate] = useState(
    () => searchParams.get('start') || ''
  )
  const [endDate, setEndDate] = useState(() => searchParams.get('end') || '')
  const [senderName, setSenderName] = useState('')
  const [senderPhone, setSenderPhone] = useState('')
  const [receiptFile, setReceiptFile] = useState(null)
  const [agreed, setAgreed] = useState(true)
  const [localError, setLocalError] = useState('')

  useEffect(() => {
    if (isPaymentMode) {
      dispatch(fetchBookingById(bookingId))
      return () => {
        dispatch(clearCurrentBooking())
        dispatch(clearPaymentsError())
      }
    }
    if (spaceId) {
      dispatch(fetchSpaceById(spaceId))
    }
    return () => {
      dispatch(clearCurrentSpace())
      dispatch(clearBookingsError())
    }
  }, [dispatch, isPaymentMode, bookingId, spaceId])

  const pricing = useMemo(() => {
    if (isPaymentMode && booking) {
      return {
        days: booking.days || 1,
        dailyPrice: booking.dailyPrice || 0,
        subtotal: booking.subtotal || 0,
        serviceFee: booking.serviceFee || 0,
        vat: booking.vat || 0,
        vatPercentage: settings?.vatPercentage ?? 14,
        total: booking.total || 0,
        currency: booking.currency || settings?.currency || 'EGP',
      }
    }

    const dailyPrice = Number(space?.pricePerDay ?? 0)
    const days = computeDays(startDate, endDate)
    const subtotal = dailyPrice * days
    const feeType = settings?.serviceFeeType ?? 'percentage'
    const feeValue = Number(settings?.serviceFeeValue ?? 0)
    const vatPct = Number(settings?.vatPercentage ?? 14)

    const serviceFee =
      days > 0
        ? feeType === 'fixed'
          ? feeValue
          : Math.round((subtotal * feeValue) / 100)
        : 0
    const vat = Math.round(((subtotal + serviceFee) * vatPct) / 100)
    const total = subtotal + serviceFee + vat

    return {
      days,
      dailyPrice,
      subtotal,
      serviceFee,
      vat,
      vatPercentage: vatPct,
      total,
      currency: settings?.currency || 'EGP',
    }
  }, [isPaymentMode, booking, space, startDate, endDate, settings])

  const summaryData = useMemo(() => {
    if (isPaymentMode && booking) {
      return {
        image: booking.spaceImage,
        categoryName: 'حجز معتمد',
        title: booking.spaceTitle,
        location: booking.spaceCity || 'مصر',
        badge: 'بانتظار الدفع',
      }
    }
    return {
      image: space?.coverImage || space?.images?.[0] || '',
      categoryName: space?.category?.name || 'مساحة تجارية',
      title: space?.title || 'مساحة تجارية',
      location:
        [space?.district?.name, space?.city?.name].filter(Boolean).join('، ') ||
        'مصر',
      badge: space?.status === 'published' ? 'متاح فوراً' : 'قيد المراجعة',
    }
  }, [isPaymentMode, booking, space])

  const handleSubmit = async () => {
    setLocalError('')

    if (!agreed) {
      setLocalError('يرجى الموافقة على الشروط والأحكام للمتابعة.')
      return
    }

    if (isPaymentMode) {
      if (!booking) {
        setLocalError('بيانات الحجز غير متوفرة.')
        return
      }
      if (booking.status !== 'approved') {
        setLocalError('يمكن رفع إيصال الدفع للحجوزات المعتمدة فقط.')
        return
      }
      if (!receiptFile) {
        setLocalError('يرجى إرفاق صورة إيصال التحويل عبر إنستاباي.')
        return
      }

      const formData = buildReceiptFormData({
        receipt: receiptFile,
        senderName,
        senderPhone,
      })

      const res = await dispatch(
        uploadPaymentReceipt({
          bookingId: booking.id,
          data: formData,
        })
      )
      if (uploadPaymentReceipt.fulfilled.match(res)) {
        navigate('/orders')
      }
      return
    }

    if (!spaceId) {
      setLocalError('يرجى اختيار مساحة تجارية أولاً.')
      return
    }
    if (!startDate || !endDate || pricing.days < 1) {
      setLocalError('يرجى اختيار تاريخ بدء وانتهاء صحيحين.')
      return
    }

    const res = await dispatch(
      createBooking({
        spaceId,
        startDate,
        endDate,
      })
    )
    if (createBooking.fulfilled.match(res)) {
      navigate('/orders')
    }
  }

  const loading = isPaymentMode ? bookingLoading : spaceLoading
  const submitting = isPaymentMode ? paymentSubmitting : bookingSubmitting
  const error =
    localError || (isPaymentMode ? paymentError : bookingError) || ''

  return {
    isPaymentMode,
    spaceId,
    bookingId,
    space,
    booking,
    settings,
    startDate: isPaymentMode ? booking?.startDate || '' : startDate,
    setStartDate,
    endDate: isPaymentMode ? booking?.endDate || '' : endDate,
    setEndDate,
    senderName,
    setSenderName,
    senderPhone,
    setSenderPhone,
    receiptFile,
    setReceiptFile,
    agreed,
    setAgreed,
    pricing,
    summaryData,
    loading,
    submitting,
    error,
    handleSubmit,
  }
}
