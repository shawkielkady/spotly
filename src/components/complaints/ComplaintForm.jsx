import { useState } from 'react'
import {
  AlertCircle,
  Building2,
  Loader2,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react'

const EGYPT_PHONE_REGEX = /^01[0125][0-9]{8}$/

export default function ComplaintForm({
  bookings = [],
  bookingsLoading = false,
  initialBookingId = '',
  submitting = false,
  onSubmit,
  onCancel,
}) {
  const [complaintType, setComplaintType] = useState(
    initialBookingId ? 'booking' : 'general'
  )
  const [selectedBookingId, setSelectedBookingId] = useState(
    initialBookingId || bookings[0]?.id || ''
  )
  const [phone, setPhone] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  const effectiveBookingId = selectedBookingId || bookings[0]?.id || ''

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const trimmedPhone = phone.trim()
    const trimmedTitle = title.trim()
    const trimmedDescription = description.trim()

    if (!EGYPT_PHONE_REGEX.test(trimmedPhone)) {
      setError(
        'يرجى إدخال رقم موبايل مصري صحيح (11 رقماً يبدأ بـ 010 أو 011 أو 012 أو 015).'
      )
      return
    }
    if (trimmedTitle.length < 8 || trimmedTitle.length > 50) {
      setError('يجب أن يكون عنوان الشكوى بين 8 و 50 حرفاً.')
      return
    }
    if (trimmedDescription.length < 1 || trimmedDescription.length > 500) {
      setError('يرجى كتابة تفاصيل الشكوى (بحد أقصى 500 حرف).')
      return
    }

    const linkedBooking =
      complaintType === 'booking'
        ? bookings.find((b) => String(b.id) === String(effectiveBookingId)) ||
          null
        : null

    if (complaintType === 'booking' && !linkedBooking) {
      setError('لا يوجد حجز محدد. يمكنك تقديم شكوى عامة إذا لم يكن لديك حجوزات.')
      return
    }

    const ok = await onSubmit?.({
      type: complaintType,
      booking: linkedBooking,
      phone: trimmedPhone,
      title: trimmedTitle,
      description: trimmedDescription,
    })

    if (ok) {
      setPhone('')
      setTitle('')
      setDescription('')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-5 sm:p-6 border border-neutral-100 shadow-xs mb-6 space-y-5"
    >
      <div className="space-y-1">
        <h2 className="text-lg font-extrabold text-neutral">تقديم شكوى جديدة</h2>
        <p className="text-xs sm:text-sm font-medium text-neutral-500">
          اختر نوع الشكوى وأدخل التفاصيل بدقة ليتمكن فريق الدعم من مراجعتها
          ومعالجتها.
        </p>
      </div>

      {/* Complaint Type Toggle */}
      <div className="space-y-2">
        <span className="block text-xs font-bold text-neutral">نوع الشكوى</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setComplaintType('booking')}
            className={`p-3.5 rounded-xl border text-right flex items-center gap-3 transition-all cursor-pointer ${
              complaintType === 'booking'
                ? 'border-primary bg-primary-50/60 text-primary shadow-xs'
                : 'border-neutral-200 bg-neutral-50/70 text-neutral-600 hover:border-primary/40'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                complaintType === 'booking'
                  ? 'bg-primary text-white'
                  : 'bg-white text-neutral-500 border border-neutral-200'
              }`}
            >
              <Building2 size={18} />
            </div>
            <div>
              <span className="block text-sm font-extrabold text-neutral">
                شكوى في مساحة مستأجرة
              </span>
              <span className="block text-[11px] font-medium text-neutral-500">
                مرتبطة بأحد حجوزاتك المسجلة على المنصة
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setComplaintType('general')}
            className={`p-3.5 rounded-xl border text-right flex items-center gap-3 transition-all cursor-pointer ${
              complaintType === 'general'
                ? 'border-primary bg-primary-50/60 text-primary shadow-xs'
                : 'border-neutral-200 bg-neutral-50/70 text-neutral-600 hover:border-primary/40'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                complaintType === 'general'
                  ? 'bg-primary text-white'
                  : 'bg-white text-neutral-500 border border-neutral-200'
              }`}
            >
              <MessageSquare size={18} />
            </div>
            <div>
              <span className="block text-sm font-extrabold text-neutral">
                شكوى عامة
              </span>
              <span className="block text-[11px] font-medium text-neutral-500">
                متعلقة بالمنصة أو الدفع أو تجربة الاستخدام
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Linked Booking Selector (when complaintType === 'booking') */}
      {complaintType === 'booking' && (
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-neutral">
            اختر الحجز / المساحة المستأجرة *
          </label>
          {bookingsLoading ? (
            <div className="h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center gap-2 text-xs font-semibold text-neutral-500">
              <Loader2 size={14} className="animate-spin text-primary" />
              <span>جاري تحميل حجوزاتك...</span>
            </div>
          ) : bookings.length === 0 ? (
            <div className="rounded-xl bg-amber-50 border border-amber-200/70 p-3 text-xs font-semibold text-amber-800">
              لا توجد حجوزات مسجلة في حسابك حالياً. يمكنك اختيار «شكوى عامة»
              لتقديم شكوى بدون ربطها بحجز.
            </div>
          ) : (
            <select
              value={effectiveBookingId}
              onChange={(e) => setSelectedBookingId(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15"
            >
              {bookings.map((bk) => (
                <option key={bk.id} value={bk.id}>
                  #{bk.code} — {bk.spaceTitle}
                  {bk.startDate ? ` (${bk.startDate})` : ''}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {/* Phone & Title */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-neutral">
            رقم الهاتف للتواصل *
          </label>
          <div className="relative flex items-center">
            <Phone
              size={15}
              className="absolute start-3.5 text-neutral-400 pointer-events-none"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="010xxxxxxxx"
              dir="ltr"
              maxLength={11}
              className="w-full h-11 ps-10 pe-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15"
            />
          </div>
          <span className="block text-[11px] font-medium text-neutral-400">
            رقم موبايل مصري (يبدأ بـ 010 أو 011 أو 012 أو 015)
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-bold text-neutral">
              عنوان الشكوى *
            </label>
            <span
              className={`text-[11px] font-bold ${
                title.trim().length > 50 ||
                (title.trim().length > 0 && title.trim().length < 8)
                  ? 'text-danger'
                  : 'text-neutral-400'
              }`}
            >
              {title.trim().length}/50
            </span>
          </div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثال: عطل في التكييف داخل المساحة المحجوزة"
            maxLength={50}
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15"
          />
          <span className="block text-[11px] font-medium text-neutral-400">
            بين 8 و 50 حرفاً
          </span>
        </div>
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold text-neutral">
            تفاصيل الشكوى *
          </label>
          <span
            className={`text-[11px] font-bold ${
              description.trim().length > 500
                ? 'text-danger'
                : 'text-neutral-400'
            }`}
          >
            {description.trim().length}/500
          </span>
        </div>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
          placeholder="اشرح المشكلة بالتفصيل وأي معلومات إضافية تساعد فريق الدعم على حلها بسرعة..."
          className="w-full p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-medium text-neutral outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15 resize-none"
        />
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-3.5 flex items-center gap-2 text-xs sm:text-sm font-semibold text-danger">
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="px-4 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral text-xs sm:text-sm font-bold transition-colors cursor-pointer disabled:opacity-60"
          >
            إلغاء
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-linear-to-br from-primary to-tertiary text-white text-xs sm:text-sm font-bold shadow-[0_4px_12px_rgba(108,99,255,0.28)] hover:shadow-[0_6px_16px_rgba(108,99,255,0.36)] active:scale-98 transition-all cursor-pointer disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Send size={15} />
          )}
          <span>{submitting ? 'جاري الإرسال...' : 'إرسال الشكوى'}</span>
        </button>
      </div>
    </form>
  )
}
