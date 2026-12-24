import { Link } from 'react-router-dom'
import { Calendar, Loader2, Star } from 'lucide-react'
import StatusBadge from '../admin/ui/StatusBadge'
import Pagination from '../../shared components/ui/Pagination'

export default function MyReviewsSection({
  reviews = [],
  pagination = null,
  loading = false,
  page = 1,
  onPageChange,
}) {
  const totalPages = Math.max(1, pagination?.totalPages || 1)
  const totalCount = pagination?.total ?? reviews.length

  if (loading && reviews.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
        <Loader2 size={28} className="animate-spin text-primary" />
        <span className="text-sm font-bold">جاري تحميل تقييماتك...</span>
      </div>
    )
  }

  if (reviews.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center space-y-3">
        <Star size={32} className="mx-auto text-neutral-400" />
        <h2 className="text-base font-extrabold text-neutral">
          لم تقم بإضافة تقييمات بعد
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 font-medium">
          بعد إكمال حجزك والتحقق من الدفع يمكنك الضغط على «تقييم التجربة» من
          قائمة حجوزاتك.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <article
          key={review.id}
          className="bg-white rounded-2xl p-4 sm:p-5 border border-neutral-100 shadow-xs space-y-3"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={review.visibility} />
                <span className="text-xs font-bold text-neutral-400" dir="ltr">
                  #{review.bookingCode}
                </span>
              </div>
              {review.spaceId ? (
                <Link
                  to={`/spaces/${review.spaceId}`}
                  className="text-base font-extrabold text-neutral hover:text-primary transition-colors block"
                >
                  {review.spaceTitle}
                </Link>
              ) : (
                <h3 className="text-base font-extrabold text-neutral">
                  {review.spaceTitle}
                </h3>
              )}
            </div>

            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className={
                      i < review.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-neutral-200'
                    }
                  />
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-500">
                <Calendar size={12} />
                <span>{review.createdAt}</span>
              </span>
            </div>
          </div>

          {review.comment && (
            <p className="text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed bg-neutral-50 border border-neutral-100 rounded-xl p-3.5 whitespace-pre-line">
              {review.comment}
            </p>
          )}
        </article>
      ))}

      {totalCount > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={onPageChange}
          totalLabel={`عرض ${reviews.length} من أصل ${totalCount} تقييمات`}
        />
      )}
    </div>
  )
}

