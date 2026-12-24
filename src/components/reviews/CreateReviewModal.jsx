import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, Loader2, Send, Star, X } from 'lucide-react'

const RATING_LABELS = {
  1: 'سيئ جداً',
  2: 'مقبول',
  3: 'جيد',
  4: 'جيد جداً',
  5: 'ممتاز',
}

export default function CreateReviewModal({
  isOpen = false,
  booking = null,
  eligibleBookings = [],
  spaceTitle = '',
  submitting = false,
  error = '',
  onSubmit,
  onClose,
}) {
  const [selectedBookingId, setSelectedBookingId] = useState(
    booking?.id || eligibleBookings[0]?.id || ''
  )
  const [rating, setRating] = useState(5)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState('')
  const [localError, setLocalError] = useState('')

  if (!isOpen) return null

  const effectiveBookingId =
    booking?.id || selectedBookingId || eligibleBookings[0]?.id || ''
  const hasBookingToReview = Boolean(effectiveBookingId)
  const activeRating = hoveredRating || rating

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLocalError('')

    if (!effectiveBookingId) {
      setLocalError('يرجى اختيار حجز مكتمل لتقييمه.')
      return
    }
    if (rating < 1 || rating > 5) {
      setLocalError('يرجى اختيار تقييم من 1 إلى 5 نجوم.')
      return
    }
    if (comment.trim().length > 1000) {
      setLocalError('الحد الأقصى للتعليق هو 1000 حرف.')
      return
    }

    const ok = await onSubmit?.({
      bookingId: effectiveBookingId,
      rating,
      comment: comment.trim(),
    })
    if (ok) {
      setComment('')
      setRating(5)
      onClose?.()
    }
  }

  return (
    <div
      className="fixed inset-0 z-120 flex items-center justify-center p-4 bg-neutral/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl p-5 sm:p-6 shadow-xl border border-neutral-100 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-neutral-100">
          <div>
            <h3 className="text-lg font-extrabold text-neutral">
              تقييم تجربتك
            </h3>
            <p className="text-xs font-medium text-neutral-500 mt-0.5">
              {booking?.spaceTitle || spaceTitle || 'شاركنا رأيك في المساحة التجارية'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral-600 flex items-center justify-center hover:bg-neutral-200 cursor-pointer shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        {!hasBookingToReview ? (
          <div className="space-y-4">
            <div className="rounded-xl bg-amber-50 border border-amber-200/70 p-4 flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-amber-800">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <span>
                يمكن إضافة تقييم فقط بعد إكمال حجز لهذه المساحة والتحقق من دفعه.
                يمكنك متابعة حالة حجوزاتك وتقييم الحجوزات المكتملة من صفحة
                «حجوزاتي».
              </span>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral text-xs font-bold cursor-pointer"
              >
                إغلاق
              </button>
              <Link
                to="/orders"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-600 transition-colors"
              >
                الذهاب إلى حجوزاتي
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Booking Info / Selector */}
            {booking ? (
              <div className="rounded-xl bg-primary-50/55 border border-primary/15 px-4 py-3 flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-neutral-600">
                  الحجز المرتبط بالتقييم:
                </span>
                <span className="font-extrabold text-primary" dir="ltr">
                  #{booking.code}
                </span>
              </div>
            ) : (
              eligibleBookings.length > 1 && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-neutral">
                    اختر الحجز المكتمل *
                  </label>
                  <select
                    value={effectiveBookingId}
                    onChange={(e) => setSelectedBookingId(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
                  >
                    {eligibleBookings.map((b) => (
                      <option key={b.id} value={b.id}>
                        #{b.code} — {b.startDate} إلى {b.endDate}
                      </option>
                    ))}
                  </select>
                </div>
              )
            )}

            {/* Star Selector */}
            <div className="space-y-2 text-center py-2">
              <span className="block text-xs font-bold text-neutral-500">
                اختر تقييمك بالنجوم
              </span>
              <div
                className="flex items-center justify-center gap-2"
                onMouseLeave={() => setHoveredRating(0)}
              >
                {[1, 2, 3, 4, 5].map((starValue) => {
                  const isFilled = starValue <= activeRating
                  return (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => setRating(starValue)}
                      onMouseEnter={() => setHoveredRating(starValue)}
                      aria-label={`${starValue} نجوم`}
                      className="p-1.5 rounded-xl hover:bg-amber-50 transition-transform hover:scale-110 cursor-pointer"
                    >
                      <Star
                        size={28}
                        className={
                          isFilled
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-neutral-300'
                        }
                      />
                    </button>
                  )
                })}
              </div>
              <span className="inline-block text-xs font-extrabold text-primary">
                {RATING_LABELS[activeRating]} ({activeRating}/5)
              </span>
            </div>

            {/* Comment */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-neutral">
                  تعليقك عن التجربة (اختياري)
                </label>
                <span className="text-[11px] font-bold text-neutral-400">
                  {comment.trim().length}/1000
                </span>
              </div>
              <textarea
                rows={4}
                maxLength={1000}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                disabled={submitting}
                placeholder="اكتب رأيك حول الموقع، التجهيزات، وسهولة التعامل..."
                className="w-full p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-medium text-neutral outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15 resize-none disabled:opacity-60"
              />
            </div>

            {(localError || error) && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex items-center gap-2 text-xs font-semibold text-danger">
                <AlertCircle size={16} className="shrink-0" />
                <span>{localError || error}</span>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-neutral-100">
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="px-4 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-60"
              >
                إلغاء
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-linear-to-br from-primary to-tertiary text-white text-xs sm:text-sm font-bold shadow-[0_4px_12px_rgba(108,99,255,0.28)] hover:shadow-[0_6px_16px_rgba(108,99,255,0.36)] transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Send size={15} />
                )}
                <span>{submitting ? 'جاري الإرسال...' : 'نشر التقييم'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

