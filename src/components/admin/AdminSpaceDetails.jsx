import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check, Edit3, MapPin, Sparkles } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DetailsSection from './ui/DetailsSection'
import ImageGallery from './ui/ImageGallery'
import StatusBadge from './ui/StatusBadge'
import RatingDisplay from './ui/RatingDisplay'
import { AMENITIES_OPTIONS, SPACES_DATA } from '../../data/admin/spacesData'

export default function AdminSpaceDetails() {
  const { id } = useParams()
  const initialSpace =
    SPACES_DATA.find((s) => String(s.id) === String(id)) || SPACES_DATA[0]
  const [isFeatured, setIsFeatured] = useState(initialSpace.isFeatured)
  const isEligibleForFeatured = initialSpace.status === 'published'

  const amenityLabels = initialSpace.amenities.map(
    (key) => AMENITIES_OPTIONS.find((opt) => opt.key === key)?.label || key
  )

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المساحات التجارية', to: '/admin/spaces' },
          { label: initialSpace.title },
        ]}
        title={initialSpace.title}
        description={`${initialSpace.categoryName} • ${initialSpace.cityName}، ${initialSpace.districtName}`}
        actions={
          <>
            <Link
              to="/admin/spaces"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary"
            >
              <ArrowRight size={16} />
              <span>رجوع</span>
            </Link>
            <Link
              to={`/admin/spaces/${initialSpace.id}/edit`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold"
            >
              <Edit3 size={16} />
              <span>تعديل المساحة</span>
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-6 items-start">
        {/* Left: Gallery & Description */}
        <div className="space-y-6">
          <DetailsSection title="معرض الصور">
            <ImageGallery images={initialSpace.images} />
          </DetailsSection>

          <DetailsSection title="المعلومات الأساسية والوصف">
            <p className="text-sm font-medium text-neutral-600 leading-relaxed mb-5">
              {initialSpace.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-neutral-100 text-xs sm:text-sm">
              <div>
                <span className="block text-neutral-500 text-xs mb-0.5">
                  المساحة
                </span>
                <span className="font-extrabold text-neutral">
                  {initialSpace.area} م²
                </span>
              </div>
              <div>
                <span className="block text-neutral-500 text-xs mb-0.5">
                  الارتفاع
                </span>
                <span className="font-extrabold text-neutral">
                  {initialSpace.height} متر
                </span>
              </div>
              <div>
                <span className="block text-neutral-500 text-xs mb-0.5">
                  الحد الأدنى للحجز
                </span>
                <span className="font-extrabold text-neutral">
                  {initialSpace.minBookingDays} أيام
                </span>
              </div>
              <div>
                <span className="block text-neutral-500 text-xs mb-0.5">
                  تاريخ الإضافة
                </span>
                <span className="font-extrabold text-neutral">
                  {initialSpace.createdAt}
                </span>
              </div>
            </div>
          </DetailsSection>

          <DetailsSection title="التجهيزات والمرافق">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {amenityLabels.map((label) => (
                <div
                  key={label}
                  className="p-3 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center gap-2 text-xs sm:text-sm font-bold text-neutral"
                >
                  <Check size={15} className="text-secondary shrink-0" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </DetailsSection>
        </div>

        {/* Right: Status, Pricing, Location, Reviews Summary */}
        <div className="space-y-6">
          <DetailsSection title="حالة النشر والتمييز">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-neutral-500">
                  حالة النشر
                </span>
                <StatusBadge status={initialSpace.status} />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-neutral-500">
                  الظهور في المميزة
                </span>
                <StatusBadge status={isFeatured ? 'featured' : 'standard'} />
              </div>

              <button
                type="button"
                disabled={!isEligibleForFeatured}
                onClick={() => setIsFeatured((prev) => !prev)}
                className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors ${
                  !isEligibleForFeatured
                    ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                    : isFeatured
                      ? 'bg-neutral-100 text-neutral hover:bg-neutral-200 cursor-pointer'
                      : 'bg-primary text-white hover:bg-primary-600 cursor-pointer'
                }`}
              >
                <Sparkles size={16} />
                <span>
                  {!isEligibleForFeatured
                    ? 'متاح للمساحات المنشورة فقط'
                    : isFeatured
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
                {initialSpace.pricePerDay.toLocaleString()} ج.م
              </span>
            </div>
          </DetailsSection>

          <DetailsSection title="معلومات الموقع">
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-start gap-2 text-neutral-700 font-semibold">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                <span>{initialSpace.address}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-100 text-xs">
                <div>
                  <span className="text-neutral-500 block">Latitude</span>
                  <span className="font-bold text-neutral" dir="ltr">
                    {initialSpace.latitude}
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Longitude</span>
                  <span className="font-bold text-neutral" dir="ltr">
                    {initialSpace.longitude}
                  </span>
                </div>
              </div>
            </div>
          </DetailsSection>

          <DetailsSection title="ملخص التقييمات">
            <div className="flex items-center justify-between">
              <RatingDisplay
                rating={initialSpace.rating}
                count={initialSpace.reviewsCount}
              />
              <Link
                to="/admin/reviews"
                className="text-xs font-bold text-primary hover:underline"
              >
                إدارة التقييمات
              </Link>
            </div>
          </DetailsSection>
        </div>
      </div>
    </div>
  )
}

