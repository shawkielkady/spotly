import {
  Car,
  Check,
  CheckCircle2,
  Lightbulb,
  Loader2,
  MapPin,
  Plug,
  ShieldCheck,
  Snowflake,
  Star,
  Wifi,
} from 'lucide-react'
import { AMENITIES_OPTIONS } from '../../data/admin/spacesData'
import Pagination from '../../shared components/ui/Pagination'

const AMENITY_ICON_MAP = {
  lighting: Lightbulb,
  ac: Snowflake,
  security: ShieldCheck,
  wifi: Wifi,
  power: Plug,
  parking: Car,
}

export default function SpaceDetailsInfo({
  space,
  reviews = [],
  reviewsPagination = null,
  reviewsLoading = false,
  reviewsPage = 1,
  onReviewsPageChange,
  onOpenReviewModal,
  reviewSuccess = '',
}) {
  const amenities = (space.amenities || []).map((key) => {
    const found = AMENITIES_OPTIONS.find((opt) => opt.key === key)
    return {
      key,
      label: found?.label || key,
      Icon: AMENITY_ICON_MAP[key] || Check,
    }
  })

  return (
    <div className="space-y-6">
      {/* About the Space */}
      <div className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-xs">
        <h2 className="text-lg font-extrabold text-neutral mb-3">
          عن المساحة التجارية
        </h2>
        <p className="text-sm font-medium text-neutral-600 leading-relaxed mb-5">
          {space.description}
        </p>

        <div className="pt-4 border-t border-neutral-100 grid grid-cols-3 gap-4">
          <div>
            <span className="block text-xs font-medium text-neutral-500 mb-0.5">
              التصنيف
            </span>
            <span className="text-sm font-extrabold text-neutral">
              {space.categoryName || '—'}
            </span>
          </div>
          <div>
            <span className="block text-xs font-medium text-neutral-500 mb-0.5">
              الارتفاع
            </span>
            <span className="text-sm font-extrabold text-neutral">
              {space.height ? `${space.height} متر` : '—'}
            </span>
          </div>
          <div>
            <span className="block text-xs font-medium text-neutral-500 mb-0.5">
              الحد الأدنى للحجز
            </span>
            <span className="text-sm font-extrabold text-neutral">
              {space.minBookingDays} أيام
            </span>
          </div>
        </div>
      </div>

      {/* Amenities */}
      {amenities.length > 0 && (
        <div className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-xs">
          <h2 className="text-lg font-extrabold text-neutral mb-4">
            التجهيزات والمرافق المتاحة
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {amenities.map(({ key, label, Icon }) => (
              <div
                key={key}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-neutral-50 border border-neutral-100 text-xs sm:text-sm font-bold text-neutral"
              >
                <Icon size={17} className="text-primary shrink-0" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Location Map Placeholder */}
      <div className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-xs">
        <h2 className="text-lg font-extrabold text-neutral mb-1">
          الموقع الجغرافي
        </h2>
        <p className="text-xs sm:text-sm font-medium text-neutral-500 mb-4">
          {space.address}
        </p>

        <div className="relative h-56 rounded-2xl overflow-hidden border border-neutral-200 bg-linear-to-br from-[#E6F2F8] via-[#EDF5F1] to-[#E3EFF7] flex items-center justify-center">
          <div
            className="absolute inset-0 opacity-60 bg-[linear-gradient(to_right,rgba(120,127,160,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,127,160,0.15)_1px,transparent_1px)] bg-size-[36px_36px]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center gap-1.5 text-center px-4">
            <div className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center shadow-[0_6px_16px_rgba(108,99,255,0.35)]">
              <MapPin size={22} />
            </div>
            <span className="text-sm font-extrabold text-neutral">
              {space.cityName || 'موقع المساحة'}
            </span>
          </div>

          <div className="absolute bottom-3 start-3 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-xl shadow-sm border border-neutral-100 inline-flex items-center gap-1.5 text-xs font-bold text-neutral">
            <MapPin size={14} className="text-primary" />
            <span>
              {space.cityName}
              {space.districtName ? `، ${space.districtName}` : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-extrabold text-neutral mb-1">
              تقييمات العملاء
            </h2>
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <div className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < Math.round(space.rating || 0)
                        ? 'fill-amber-400'
                        : 'text-neutral-200'
                    }
                  />
                ))}
              </div>
              <span className="font-extrabold text-neutral">
                {space.rating || '—'}
              </span>
              <span className="font-medium text-neutral-500">
                ({space.reviewsCount} تقييم)
              </span>
            </div>
          </div>

          {onOpenReviewModal && (
            <button
              type="button"
              onClick={onOpenReviewModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Star size={14} />
              <span>أضف تقييماً</span>
            </button>
          )}
        </div>

        {reviewSuccess && (
          <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex items-center gap-2 text-xs font-bold text-emerald-700">
            <CheckCircle2 size={16} className="shrink-0" />
            <span>{reviewSuccess}</span>
          </div>
        )}

        {reviewsLoading ? (
          <div className="py-6 flex items-center justify-center gap-2 text-xs font-bold text-neutral-500">
            <Loader2 size={16} className="animate-spin text-primary" />
            <span>جاري تحميل التقييمات...</span>
          </div>
        ) : reviews.length === 0 ? (
          <p className="text-xs sm:text-sm font-medium text-neutral-500">
            لا توجد تقييمات لهذه المساحة بعد.
          </p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="p-4 rounded-xl bg-neutral-50 border border-neutral-100"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-primary-100 text-primary text-xs font-extrabold flex items-center justify-center">
                      {review.initials}
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-neutral">
                        {review.userName}
                      </h3>
                      <span className="text-[11px] font-medium text-neutral-500">
                        {review.createdAt}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={13}
                        className={
                          i < review.rating
                            ? 'fill-amber-400'
                            : 'text-neutral-200'
                        }
                      />
                    ))}
                  </div>
                </div>

                {review.comment && (
                  <p className="text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed">
                    {review.comment}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {(reviewsPagination?.totalPages || 1) > 1 && (
          <Pagination
            currentPage={reviewsPage}
            totalPages={reviewsPagination.totalPages}
            onPageChange={onReviewsPageChange}
            totalLabel={`عرض ${reviews.length} من أصل ${reviewsPagination.total ?? reviews.length} تقييمات`}
          />
        )}
      </div>
    </div>
  )
}
