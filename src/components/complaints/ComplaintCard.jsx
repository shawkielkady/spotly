import {
  Building2,
  Calendar,
  Eye,
  MessageSquare,
  Phone,
} from 'lucide-react'
import StatusBadge from '../admin/ui/StatusBadge'

export default function ComplaintCard({ complaint, onViewDetails }) {
  const { code, status, booking, phone, title, description, createdAt } =
    complaint
  const isBookingComplaint = Boolean(booking)

  return (
    <article className="bg-white rounded-2xl p-4 sm:p-5 border border-neutral-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:shadow-md hover:border-primary/20">
      <div className="space-y-2 flex-1 min-w-0">
        {/* Top Row: Status, Type, Code */}
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={status} />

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
            <span>{isBookingComplaint ? 'شكوى على مساحة' : 'شكوى عامة'}</span>
          </span>

          <span className="text-xs font-bold text-neutral-400" dir="ltr">
            #{code}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-base sm:text-lg font-extrabold text-neutral">
          {title}
        </h2>

        {/* Description preview */}
        <p className="text-xs sm:text-sm font-medium text-neutral-600 line-clamp-2 leading-relaxed">
          {description}
        </p>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs font-medium text-neutral-500">
          {isBookingComplaint && (
            <span className="inline-flex items-center gap-1.5 font-bold text-neutral-700">
              <Building2 size={13} className="text-primary shrink-0" />
              <span>
                {booking.spaceTitle} (#{booking.code})
              </span>
            </span>
          )}

          <span className="inline-flex items-center gap-1.5">
            <Phone size={13} className="text-neutral-400 shrink-0" />
            <span dir="ltr">{phone}</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Calendar size={13} className="text-neutral-400 shrink-0" />
            <span dir="ltr">{createdAt}</span>
          </span>
        </div>
      </div>

      {/* Action */}
      <div className="flex items-center justify-end pt-3 md:pt-0 border-t md:border-t-0 border-neutral-100 shrink-0">
        <button
          type="button"
          onClick={() => onViewDetails?.(complaint)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neutral-100 hover:bg-primary-50 hover:text-primary text-neutral text-xs font-bold transition-colors cursor-pointer"
        >
          <Eye size={14} />
          <span>عرض التفاصيل</span>
        </button>
      </div>
    </article>
  )
}

