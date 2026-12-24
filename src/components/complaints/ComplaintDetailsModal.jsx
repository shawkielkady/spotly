import {
  Building2,
  Calendar,
  Loader2,
  MessageSquare,
  Phone,
  X,
} from 'lucide-react'
import StatusBadge from '../admin/ui/StatusBadge'

export default function ComplaintDetailsModal({
  complaint,
  loading = false,
  onClose,
}) {
  if (!complaint && !loading) return null

  const isBookingComplaint = Boolean(complaint?.booking)

  return (
    <div className="fixed inset-0 z-120 bg-neutral/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full p-5 sm:p-6 shadow-xl border border-neutral-100 space-y-5 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={complaint.status} />
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full ${
                  isBookingComplaint
                    ? 'bg-primary-50 text-primary'
                    : 'bg-neutral-100 text-neutral-600'
                }`}
              >
                {isBookingComplaint ? (
                  <Building2 size={12} />
                ) : (
                  <MessageSquare size={12} />
                )}
                <span>
                  {isBookingComplaint ? 'شكوى على مساحة مستأجرة' : 'شكوى عامة'}
                </span>
              </span>
              <span className="text-xs font-bold text-neutral-400" dir="ltr">
                #{complaint.code}
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-neutral">
              {complaint.title}
            </h3>
            {loading && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary">
                <Loader2 size={12} className="animate-spin" />
                <span>جاري تحديث البيانات...</span>
              </span>
            )}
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

        {/* Linked Booking Card */}
        {isBookingComplaint && (
          <div className="rounded-xl bg-primary-50/55 border border-primary/15 p-4 space-y-1">
            <span className="block text-[11px] font-bold text-primary">
              الحجز والمساحة المرتبطة
            </span>
            <p className="text-sm font-extrabold text-neutral">
              {complaint.booking.spaceTitle}
            </p>
            <p className="text-xs font-medium text-neutral-500">
              رقم الحجز:{' '}
              <span className="font-bold text-neutral" dir="ltr">
                #{complaint.booking.code}
              </span>
              {complaint.booking.startDate && complaint.booking.endDate && (
                <span>
                  {' '}
                  • {complaint.booking.startDate} إلى{' '}
                  {complaint.booking.endDate}
                </span>
              )}
            </p>
          </div>
        )}

        {/* Full Description */}
        <div className="space-y-1.5">
          <span className="block text-xs font-bold text-neutral-500">
            تفاصيل الشكوى
          </span>
          <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4 text-xs sm:text-sm font-medium text-neutral-700 leading-relaxed whitespace-pre-line">
            {complaint.description}
          </div>
        </div>

        {/* Contact & Timestamps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center gap-2.5">
            <Phone size={15} className="text-primary shrink-0" />
            <div>
              <span className="block text-[11px] text-neutral-500">
                رقم الهاتف للتواصل
              </span>
              <span className="font-extrabold text-neutral" dir="ltr">
                {complaint.phone}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center gap-2.5">
            <Calendar size={15} className="text-primary shrink-0" />
            <div>
              <span className="block text-[11px] text-neutral-500">
                تاريخ تقديم الشكوى
              </span>
              <span className="font-extrabold text-neutral" dir="ltr">
                {complaint.createdAt}
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  )
}

