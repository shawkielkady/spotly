import { Loader2, X } from 'lucide-react'
import StatusBadge from '../ui/StatusBadge'
import RatingDisplay from '../ui/RatingDisplay'

export default function ReviewDetailsModal({
  review,
  submitting = false,
  onToggleVisibility,
  onDeleteRequest,
  onClose,
}) {
  if (!review) return null

  return (
    <div
      className="fixed inset-0 z-120 flex items-center justify-center p-4 bg-neutral/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-xl border border-neutral-100 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
          <h3 className="text-base font-extrabold text-neutral">
            تفاصيل التقييم
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:bg-neutral-100 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-100 text-primary text-xs font-extrabold flex items-center justify-center">
              {review.clientInitials}
            </div>
            <div>
              <span className="block text-sm font-extrabold text-neutral">
                {review.clientName}
              </span>
              {review.clientEmail && (
                <span className="block text-[11px] text-neutral-500" dir="ltr">
                  {review.clientEmail}
                </span>
              )}
            </div>
          </div>
          <StatusBadge status={review.visibility} />
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100 space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-neutral-500">المساحة:</span>
            <span className="font-bold text-neutral">{review.spaceTitle}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-neutral-500">رقم الحجز:</span>
            <span className="font-bold text-primary" dir="ltr">
              #{review.bookingCode}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-neutral-500">التاريخ:</span>
            <span className="font-bold text-neutral">{review.createdAt}</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <RatingDisplay rating={review.rating} />
          <p className="text-sm font-medium text-neutral-700 leading-relaxed whitespace-pre-line">
            {review.comment || 'لم يضف العميل تعليقاً نصياً.'}
          </p>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-neutral-100">
          <button
            type="button"
            disabled={submitting}
            onClick={() => onToggleVisibility(review)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-50 text-primary text-xs font-bold hover:bg-primary-100 cursor-pointer disabled:opacity-60"
          >
            {submitting && <Loader2 size={13} className="animate-spin" />}
            <span>{review.isVisible ? 'إخفاء التقييم' : 'إظهار التقييم'}</span>
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={() => onDeleteRequest(review)}
            className="px-4 py-2 rounded-xl bg-red-50 text-danger text-xs font-bold hover:bg-red-100 cursor-pointer disabled:opacity-60"
          >
            حذف التقييم
          </button>
        </div>
      </div>
    </div>
  )
}
