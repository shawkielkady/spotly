import { Link } from 'react-router-dom'
import {
  Ban,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Eye,
  Loader2,
  MessageSquareWarning,
  Star,
  XCircle,
} from 'lucide-react'
import productImg from '../../assets/product.png'

const STATUS_STYLES = {
  pending: {
    label: 'قيد المراجعة',
    badgeClass: 'bg-amber-50 text-amber-700 border border-amber-200/70',
    Icon: Clock,
  },
  approved: {
    label: 'مقبول ومؤكد',
    badgeClass: 'bg-secondary-100 text-secondary-700',
    Icon: CheckCircle2,
  },
  completed: {
    label: 'مكتمل',
    badgeClass: 'bg-primary-100 text-primary',
    Icon: CheckCircle2,
  },
  cancelled: {
    label: 'ملغي',
    badgeClass: 'bg-neutral-100 text-neutral-500',
    Icon: Ban,
  },
  rejected: {
    label: 'مرفوض',
    badgeClass: 'bg-red-50 text-danger border border-red-200/70',
    Icon: XCircle,
  },
}

export default function OrderCard({
  order,
  onCancel,
  isCancelling = false,
  onReview,
  hasReviewed = false,
}) {
  const {
    id,
    code,
    status,
    spaceId,
    spaceTitle,
    spaceImage,
    startDate,
    endDate,
    days,
    total,
    rejectionReason,
  } = order

  const statusConfig = STATUS_STYLES[status] || STATUS_STYLES.pending
  const StatusIcon = statusConfig.Icon
  const isCancelledOrRejected = status === 'cancelled' || status === 'rejected'
  const dateRange =
    startDate && endDate
      ? `${startDate} - ${endDate} (${days} أيام)`
      : '—'

  return (
    <article className="bg-white rounded-2xl p-4 sm:p-5 border border-neutral-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:shadow-md hover:border-primary/20">
      {/* Right Side: Image & Booking Info */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div
          className={`w-full sm:w-28 h-40 sm:h-24 rounded-xl overflow-hidden bg-neutral-100 shrink-0 ${
            isCancelledOrRejected ? 'grayscale opacity-75' : ''
          }`}
        >
          <img
            src={spaceImage || productImg}
            alt={spaceTitle}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-1.5">
          {/* Status & Code */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full ${statusConfig.badgeClass}`}
            >
              <StatusIcon size={13} />
              <span>{statusConfig.label}</span>
            </span>

            <span className="text-xs font-bold text-neutral-400" dir="ltr">
              #{code}
            </span>
          </div>

          {/* Space Title */}
          <h2 className="text-base sm:text-lg font-extrabold text-neutral">
            {spaceTitle}
          </h2>

          {/* Date Range */}
          <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-500">
            <Calendar size={14} className="text-neutral-400 shrink-0" />
            <span>{dateRange}</span>
          </div>

          {status === 'rejected' && rejectionReason && (
            <p className="text-xs font-semibold text-danger">
              سبب الرفض: {rejectionReason}
            </p>
          )}
        </div>
      </div>

      {/* Left Side: Total Price & Actions */}
      <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-neutral-100 shrink-0">
        <div className="md:text-left">
          <span className="block text-[11px] font-semibold text-neutral-500">
            المبلغ الإجمالي
          </span>
          <span
            className={`text-lg sm:text-xl font-extrabold ${
              isCancelledOrRejected
                ? 'line-through text-neutral-400'
                : 'text-primary'
            }`}
          >
            {Number(total || 0).toLocaleString('en-US')} ج.م
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {spaceId && (
            <Link
              to={`/spaces/${spaceId}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral text-xs font-bold transition-colors"
            >
              <Eye size={14} />
              <span>تفاصيل المساحة</span>
            </Link>
          )}

          {(status === 'pending' || status === 'approved') && (
            <button
              type="button"
              onClick={() => onCancel?.(id)}
              disabled={isCancelling}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-danger text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
            >
              {isCancelling ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <XCircle size={14} />
              )}
              <span>إلغاء الطلب</span>
            </button>
          )}

          {status === 'approved' && (
            <Link
              to={`/checkout?bookingId=${id}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-linear-to-br from-primary to-tertiary text-white text-xs font-bold shadow-[0_4px_10px_rgba(108,99,255,0.22)] hover:shadow-[0_6px_14px_rgba(108,99,255,0.32)] transition-all"
            >
              <CreditCard size={14} />
              <span>رفع إيصال الدفع</span>
            </Link>
          )}

          {status === 'completed' &&
            (hasReviewed ? (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-xs font-bold">
                <CheckCircle2 size={14} />
                <span>تم التقييم</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onReview?.(order)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary-100 hover:bg-primary-200/70 text-primary text-xs font-bold transition-colors cursor-pointer"
              >
                <Star size={14} />
                <span>تقييم التجربة</span>
              </button>
            ))}

          {id && (
            <Link
              to={`/complaints?bookingId=${encodeURIComponent(id)}&bookingCode=${encodeURIComponent(code || '')}&spaceTitle=${encodeURIComponent(spaceTitle || '')}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200/70 text-xs font-bold transition-colors"
            >
              <MessageSquareWarning size={14} />
              <span>تقديم شكوى</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
