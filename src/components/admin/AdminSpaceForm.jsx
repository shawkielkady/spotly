import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, Save } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DetailsSection from './ui/DetailsSection'
import FormField from './ui/FormField'
import ImageUploaderPreview from './ui/ImageUploaderPreview'
import { AMENITIES_OPTIONS, SPACES_DATA } from '../../data/admin/spacesData'
import { CATEGORIES_DATA } from '../../data/admin/categoriesData'
import { CITIES_DATA, DISTRICTS_DATA } from '../../data/admin/locationsData'
import productImg from '../../assets/product.png'

export default function AdminSpaceForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const existingSpace = isEdit
    ? SPACES_DATA.find((s) => String(s.id) === String(id)) || SPACES_DATA[0]
    : null

  const [cityId, setCityId] = useState(existingSpace?.cityId || 1)
  const [selectedAmenities, setSelectedAmenities] = useState(
    existingSpace?.amenities || ['lighting', 'ac']
  )
  const [images, setImages] = useState(
    existingSpace?.images || [
      { id: 1, url: productImg, label: 'الواجهة الرئيسية', order: 1, isCover: true },
    ]
  )

  const availableDistricts = DISTRICTS_DATA.filter(
    (d) => Number(d.cityId) === Number(cityId)
  )

  const toggleAmenity = (key) => {
    setSelectedAmenities((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    )
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المساحات التجارية', to: '/admin/spaces' },
          { label: isEdit ? 'تعديل مساحة' : 'إضافة مساحة جديدة' },
        ]}
        title={isEdit ? `تعديل: ${existingSpace.title}` : 'إضافة مساحة تجارية جديدة'}
        description="أدخل تفاصيل المساحة التجارية والموقع والتسعير والصور (نموذج استاتيك)."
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

      <form
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault()
          navigate('/admin/spaces')
        }}
      >
        {/* Basic Info */}
        <DetailsSection title="المعلومات الأساسية">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="عنوان المساحة" required className="md:col-span-2">
              <input
                type="text"
                defaultValue={existingSpace?.title || ''}
                placeholder="مثال: كشك تجاري مجهز في سيتي سنتر"
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              />
            </FormField>

            <FormField label="التصنيف" required>
              <select
                defaultValue={existingSpace?.categoryId || 1}
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              >
                {CATEGORIES_DATA.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="حالة النشر">
              <select
                defaultValue={existingSpace?.status || 'published'}
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              >
                <option value="published">منشورة</option>
                <option value="draft">مسودة</option>
                <option value="pending">قيد المراجعة</option>
              </select>
            </FormField>

            <FormField label="وصف المساحة" required className="md:col-span-2">
              <textarea
                rows={4}
                defaultValue={existingSpace?.description || ''}
                placeholder="اكتب وصفاً تفصيلياً للمساحة ومميزاتها..."
                className="w-full p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              />
            </FormField>
          </div>
        </DetailsSection>

        {/* Location */}
        <DetailsSection title="الموقع الجغرافي">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="المدينة" required>
              <select
                value={cityId}
                onChange={(e) => setCityId(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              >
                {CITIES_DATA.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.name}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="المنطقة" required>
              <select
                defaultValue={existingSpace?.districtId || ''}
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              >
                {availableDistricts.map((dist) => (
                  <option key={dist.id} value={dist.id}>
                    {dist.name}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="العنوان التفصيلي" required className="md:col-span-2">
              <input
                type="text"
                defaultValue={existingSpace?.address || ''}
                placeholder="اسم المول أو الشارع والمعالم القريبة"
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              />
            </FormField>

            <FormField label="خط العرض (Latitude)">
              <input
                type="text"
                dir="ltr"
                defaultValue={existingSpace?.latitude || '30.0444'}
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral text-right outline-none focus:bg-white focus:border-primary"
              />
            </FormField>

            <FormField label="خط الطول (Longitude)">
              <input
                type="text"
                dir="ltr"
                defaultValue={existingSpace?.longitude || '31.2357'}
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral text-right outline-none focus:bg-white focus:border-primary"
              />
            </FormField>
          </div>
        </DetailsSection>

        {/* Dimensions & Pricing */}
        <DetailsSection title="المساحة والتسعير">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <FormField label="المساحة (م²)" required>
              <input
                type="number"
                defaultValue={existingSpace?.area || 15}
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              />
            </FormField>

            <FormField label="الارتفاع (متر)">
              <input
                type="number"
                step="0.1"
                defaultValue={existingSpace?.height || 3.2}
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              />
            </FormField>

            <FormField label="السعر اليومي (جنيه)" required>
              <input
                type="number"
                defaultValue={existingSpace?.pricePerDay || 1000}
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              />
            </FormField>

            <FormField label="الحد الأدنى للحجز (أيام)" required>
              <input
                type="number"
                defaultValue={existingSpace?.minBookingDays || 3}
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              />
            </FormField>
          </div>
        </DetailsSection>

        {/* Amenities */}
        <DetailsSection title="التجهيزات والمرافق المتاحة">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {AMENITIES_OPTIONS.map((item) => {
              const checked = selectedAmenities.includes(item.key)
              return (
                <label
                  key={item.key}
                  className={`p-3 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-2.5 cursor-pointer transition-colors ${
                    checked
                      ? 'border-primary bg-primary-50/50 text-primary'
                      : 'border-neutral-200 bg-neutral-50 text-neutral-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleAmenity(item.key)}
                    className="w-4 h-4 accent-primary cursor-pointer"
                  />
                  <span>{item.label}</span>
                </label>
              )
            })}
          </div>
        </DetailsSection>

        {/* Images Upload & Ordering */}
        <DetailsSection
          title="صور المساحة"
          subtitle="ارفع عدة صور، اختر صورة الغلاف، ورتب ظهورها"
        >
          <ImageUploaderPreview images={images} onChange={setImages} />
        </DetailsSection>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-3">
          <Link
            to="/admin/spaces"
            className="px-5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral text-sm font-bold hover:bg-neutral-50"
          >
            إلغاء
          </Link>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-600 text-white text-sm font-bold cursor-pointer transition-colors"
          >
            <Save size={16} />
            <span>{isEdit ? 'حفظ التعديلات' : 'إنشاء المساحة'}</span>
          </button>
        </div>
      </form>
    </div>
  )
}

