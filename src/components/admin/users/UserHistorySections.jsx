import { Link } from 'react-router-dom'
import DetailsSection from '../ui/DetailsSection'
import StatusBadge from '../ui/StatusBadge'
import RatingDisplay from '../ui/RatingDisplay'

export default function UserHistorySections({ bookings, reviews }) {
  return (
    <div className="space-y-6">
      <DetailsSection title="سجل الحجوزات">
        {bookings.length === 0 ? (
          <p className="text-xs sm:text-sm font-medium text-neutral-500">
            لا توجد حجوزات مسجلة لهذا الحساب.
          </p>
        ) : (
          <div className="space-y-3">
            {bookings.map((booking) => (
              <Link
                key={booking.id}
                to={`/admin/bookings/${booking.id}`}
                className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-between gap-3 hover:border-primary/30 transition-colors"
              >
                <div>
                  <span className="text-xs font-extrabold text-primary" dir="ltr">
                    #{booking.code}
                  </span>
                  <h4 className="text-sm font-bold text-neutral mt-0.5">
                    {booking.spaceTitle}
                  </h4>
                  <span className="text-[11px] text-neutral-500">
                    {booking.startDate} → {booking.endDate} ({booking.days} أيام)
                  </span>
                </div>
                <div className="text-left space-y-1 shrink-0">
                  <span className="block text-xs font-extrabold text-neutral">
                    {booking.total.toLocaleString()} ج.م
                  </span>
                  <StatusBadge status={booking.status} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </DetailsSection>

      <DetailsSection title="سجل التقييمات">
        {reviews.length === 0 ? (
          <p className="text-xs sm:text-sm font-medium text-neutral-500">
            لم يقم هذا المستخدم بإضافة تقييمات بعد.
          </p>
        ) : (
          <div className="space-y-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-neutral">
                    {rev.spaceTitle}
                  </span>
                  <RatingDisplay rating={rev.rating} />
                </div>
                <p className="text-xs font-medium text-neutral-600 leading-relaxed">
                  {rev.comment}
                </p>
              </div>
            ))}
          </div>
        )}
      </DetailsSection>
    </div>
  )
}

