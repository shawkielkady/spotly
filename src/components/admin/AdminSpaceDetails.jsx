import { Link } from 'react-router-dom'
import { AlertCircle, ArrowRight, Check, Edit3, Loader2 } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DetailsSection from './ui/DetailsSection'
import ImageGallery from './ui/ImageGallery'
import SpaceDetailsSidebar from './spaces/SpaceDetailsSidebar'
import useAdminSpaceDetails from './spaces/useAdminSpaceDetails'
import { AMENITIES_OPTIONS } from '../../data/admin/spacesData'

export default function AdminSpaceDetails() {
  const {
    space,
    loading,
    error,
    updating,
    handleToggleFeatured,
    handleChangeStatus,
  } = useAdminSpaceDetails()

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs p-12 flex flex-col items-center justify-center gap-2 text-neutral-500">
        <Loader2 size={24} className="animate-spin text-primary" />
        <span className="text-xs sm:text-sm font-bold">
          جاري تحميل تفاصيل المساحة...
        </span>
      </div>
    )
  }

  if (!space) {
    return (
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-red-50 border border-red-200/70 flex items-center gap-2 text-xs sm:text-sm font-bold text-danger">
          <AlertCircle size={16} />
          <span>{error || 'لم يتم العثور على المساحة المطلوبة'}</span>
        </div>
        <Link
          to="/admin/spaces"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold"
        >
          <ArrowRight size={16} />
          <span>رجوع للمساحات</span>
        </Link>
      </div>
    )
  }

  const amenityLabels = space.amenities.map(
    (key) => AMENITIES_OPTIONS.find((opt) => opt.key === key)?.label || key
  )

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المساحات التجارية', to: '/admin/spaces' },
          { label: space.title },
        ]}
        title={space.title}
        description={`${space.categoryName || '—'} • ${space.cityName || '—'}${
          space.districtName ? `، ${space.districtName}` : ''
        }`}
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
              to={`/admin/spaces/${space.id}/edit`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold"
            >
              <Edit3 size={16} />
              <span>تعديل المساحة</span>
            </Link>
          </>
        }
      />

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200/70 flex items-center gap-2 text-xs sm:text-sm font-bold text-danger">
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-6 items-start">
        <div className="space-y-6">
          {space.images.length > 0 && (
            <DetailsSection title="معرض الصور">
              <ImageGallery images={space.images} />
            </DetailsSection>
          )}

          <DetailsSection title="المعلومات الأساسية والوصف">
            <p className="text-sm font-medium text-neutral-600 leading-relaxed mb-5">
              {space.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-neutral-100 text-xs sm:text-sm">
              <div>
                <span className="block text-neutral-500 text-xs mb-0.5">
                  المساحة
                </span>
                <span className="font-extrabold text-neutral">
                  {space.area} م²
                </span>
              </div>
              <div>
                <span className="block text-neutral-500 text-xs mb-0.5">
                  الارتفاع
                </span>
                <span className="font-extrabold text-neutral">
                  {space.height ? `${space.height} متر` : '—'}
                </span>
              </div>
              <div>
                <span className="block text-neutral-500 text-xs mb-0.5">
                  الحد الأدنى للحجز
                </span>
                <span className="font-extrabold text-neutral">
                  {space.minBookingDays} أيام
                </span>
              </div>
              <div>
                <span className="block text-neutral-500 text-xs mb-0.5">
                  تاريخ الإضافة
                </span>
                <span className="font-extrabold text-neutral">
                  {space.createdAt || '—'}
                </span>
              </div>
            </div>
          </DetailsSection>

          {amenityLabels.length > 0 && (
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
          )}
        </div>

        <SpaceDetailsSidebar
          space={space}
          updating={updating}
          onToggleFeatured={handleToggleFeatured}
          onChangeStatus={handleChangeStatus}
        />
      </div>
    </div>
  )
}
