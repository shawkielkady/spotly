import { Link } from 'react-router-dom'
import { AlertCircle, ArrowRight, Loader2, Save } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DetailsSection from './ui/DetailsSection'
import ImageUploaderPreview from './ui/ImageUploaderPreview'
import {
  SpaceAmenitiesSection,
  SpaceBasicSection,
  SpaceLocationSection,
  SpacePricingSection,
} from './spaces/SpaceFormSections'
import useAdminSpaceForm from './spaces/useAdminSpaceForm'

export default function AdminSpaceForm() {
  const {
    isEdit,
    existingSpace,
    detailsLoading,
    submitting,
    error,
    categories,
    cities,
    availableDistricts,
    formState,
    images,
    setImages,
    publishAfterCreate,
    setPublishAfterCreate,
    updateField,
    toggleAmenity,
    handleSubmit,
  } = useAdminSpaceForm()

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المساحات التجارية', to: '/admin/spaces' },
          { label: isEdit ? 'تعديل مساحة' : 'إضافة مساحة جديدة' },
        ]}
        title={
          isEdit
            ? `تعديل: ${existingSpace?.title || '...'}`
            : 'إضافة مساحة تجارية جديدة'
        }
        description="أدخل تفاصيل المساحة التجارية والموقع والتسعير والصور."
        actions={
          <Link
            to="/admin/spaces"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary transition-colors"
          >
            <ArrowRight size={16} />
            <span>رجوع للمساحات</span>
          </Link>
        }
      />

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200/70 flex items-center gap-2 text-xs sm:text-sm font-bold text-danger">
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {detailsLoading ? (
        <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs p-12 flex flex-col items-center justify-center gap-2 text-neutral-500">
          <Loader2 size={24} className="animate-spin text-primary" />
          <span className="text-xs sm:text-sm font-bold">
            جاري تحميل بيانات المساحة...
          </span>
        </div>
      ) : (
        <form className="space-y-6" onSubmit={handleSubmit}>
          <SpaceBasicSection
            formState={formState}
            categories={categories}
            onFieldChange={updateField}
          />

          <SpaceLocationSection
            formState={formState}
            cities={cities}
            districts={availableDistricts}
            onFieldChange={updateField}
          />

          <SpacePricingSection
            formState={formState}
            onFieldChange={updateField}
          />

          <SpaceAmenitiesSection
            selectedAmenities={formState.amenities}
            onToggle={toggleAmenity}
          />

          <DetailsSection
            title="صور المساحة"
            subtitle="ارفع حتى 10 صور، حدد صورة الغلاف ورتب ظهورها"
          >
            <ImageUploaderPreview images={images} onChange={setImages} />
          </DetailsSection>

          {!isEdit && (
            <div className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-neutral">
                  حالة النشر عند الإنشاء
                </h3>
                <p className="text-xs font-medium text-neutral-500 mt-0.5">
                  المساحات الجديدة تبدأ كمسودة (Draft). فعّل هذا الخيار لنشرها مباشرة بعد الإنشاء.
                </p>
              </div>
              <label className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold text-primary cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={publishAfterCreate}
                  onChange={(e) => setPublishAfterCreate(e.target.checked)}
                  className="w-4 h-4 accent-primary cursor-pointer"
                />
                <span>نشر المساحة مباشرة (Published)</span>
              </label>
            </div>
          )}

          <div className="flex items-center justify-end gap-3">
            <Link
              to="/admin/spaces"
              className="px-5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral text-sm font-bold hover:bg-neutral-50"
            >
              إلغاء
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-600 text-white text-sm font-bold cursor-pointer transition-colors disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Save size={16} />
              )}
              <span>{isEdit ? 'حفظ التعديلات' : 'إنشاء المساحة'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
