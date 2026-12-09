import { Link } from 'react-router-dom'
import { Loader2, MapPin, Sparkles } from 'lucide-react'
import DetailsSection from '../ui/DetailsSection'
import StatusBadge from '../ui/StatusBadge'
import RatingDisplay from '../ui/RatingDisplay'

export default function SpaceDetailsSidebar({
  space,
  updating = false,
  onToggleFeatured,
  onChangeStatus,
}) {
  const isEligibleForFeatured = space.status === 'published'

  return (
    <div className="space-y-6">
      <DetailsSection title="حالة النشر والتمييز">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-bold text-neutral-500">حالة النشر</span>
            <select
              value={space.status}
              disabled={updating}
              onChange={(e) => onChangeStatus(e.target.value)}
              className="h-9 px-3 rounded-lg bg-neutral-50 border border-neutral-200 text-xs font-bold text-neutral outline-none cursor-pointer focus:border-primary disabled:opacity-50"
            >
              <option value="draft">مسودة (Draft)</option>
              <option value="published">منشورة (Published)</option>
              <option value="archived">مؤرشفة (Archived)</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500">
              الظهور في المميزة
            </span>
            <StatusBadge status={space.isFeatured ? 'featured' : 'standard'} />
          </div>

          <button
            type="button"
            disabled={!isEligibleForFeatured || updating}
            onClick={onToggleFeatured}
            className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors ${
              !isEligibleForFeatured || updating
                ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                : space.isFeatured
                  ? 'bg-neutral-100 text-neutral hover:bg-neutral-200 cursor-pointer'
                  : 'bg-primary text-white hover:bg-primary-600 cursor-pointer'
            }`}
          >
            {updating ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Sparkles size={16} />
            )}
            <span>
              {!isEligibleForFeatured
                ? 'متاح للمساحات المنشورة فقط'
                : space.isFeatured
                  ? 'إزالة من المساحات المميزة'
                  : 'تمييز المساحة في الرئيسية'}
            </span>
          </button>
        </div>
      </DetailsSection>

      <DetailsSection title="التسعير">
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-bold text-neutral-500">
            السعر اليومي
          </span>
          <span className="text-2xl font-extrabold text-primary">
            {space.pricePerDay.toLocaleString()} ج.م
          </span>
        </div>
      </DetailsSection>

      <DetailsSection title="معلومات الموقع">
        <div className="space-y-2.5 text-xs sm:text-sm">
          <div className="flex items-start gap-2 text-neutral-700 font-semibold">
            <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
            <span>{space.address}</span>
          </div>
          {(space.latitude || space.longitude) && (
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-100 text-xs">
              <div>
                <span className="text-neutral-500 block">Latitude</span>
                <span className="font-bold text-neutral" dir="ltr">
                  {space.latitude || '—'}
                </span>
              </div>
              <div>
                <span className="text-neutral-500 block">Longitude</span>
                <span className="font-bold text-neutral" dir="ltr">
                  {space.longitude || '—'}
                </span>
              </div>
            </div>
          )}
        </div>
      </DetailsSection>

      <DetailsSection title="ملخص التقييمات">
        <div className="flex items-center justify-between">
          <RatingDisplay rating={space.rating} count={space.reviewsCount} />
          <Link
            to="/admin/reviews"
            className="text-xs font-bold text-primary hover:underline"
          >
            إدارة التقييمات
          </Link>
        </div>
      </DetailsSection>
    </div>
  )
}
