import DetailsSection from '../ui/DetailsSection'
import FormField from '../ui/FormField'
import { AMENITIES_OPTIONS } from '../../../data/admin/spacesData'

export function SpaceBasicSection({ formState, categories, onFieldChange }) {
  return (
    <DetailsSection title="المعلومات الأساسية">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="عنوان المساحة" required className="md:col-span-2">
          <input
            type="text"
            required
            value={formState.title}
            onChange={(e) => onFieldChange('title', e.target.value)}
            placeholder="مثال: كشك تجاري مجهز في سيتي سنتر"
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          />
        </FormField>

        <FormField label="التصنيف" required className="md:col-span-2">
          <select
            required
            value={formState.categoryId}
            onChange={(e) => onFieldChange('categoryId', e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          >
            <option value="" disabled>
              اختر التصنيف...
            </option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="وصف المساحة" required className="md:col-span-2">
          <textarea
            rows={4}
            required
            value={formState.description}
            onChange={(e) => onFieldChange('description', e.target.value)}
            placeholder="اكتب وصفاً تفصيلياً للمساحة ومميزاتها..."
            className="w-full p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          />
        </FormField>
      </div>
    </DetailsSection>
  )
}

export function SpaceLocationSection({
  formState,
  cities,
  districts,
  onFieldChange,
}) {
  return (
    <DetailsSection title="الموقع الجغرافي">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="المدينة" required>
          <select
            required
            value={formState.cityId}
            onChange={(e) => onFieldChange('cityId', e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          >
            <option value="" disabled>
              اختر المدينة...
            </option>
            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="المنطقة" required>
          <select
            required
            value={formState.districtId}
            onChange={(e) => onFieldChange('districtId', e.target.value)}
            disabled={!formState.cityId}
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary disabled:opacity-60"
          >
            <option value="" disabled>
              اختر المنطقة...
            </option>
            {districts.map((dist) => (
              <option key={dist.id} value={dist.id}>
                {dist.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="العنوان التفصيلي" required className="md:col-span-2">
          <input
            type="text"
            required
            value={formState.address}
            onChange={(e) => onFieldChange('address', e.target.value)}
            placeholder="اسم المول أو الشارع والمعالم القريبة"
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          />
        </FormField>

        <FormField label="خط العرض (Latitude)">
          <input
            type="text"
            dir="ltr"
            value={formState.latitude}
            onChange={(e) => onFieldChange('latitude', e.target.value)}
            placeholder="30.0444"
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral text-right outline-none focus:bg-white focus:border-primary"
          />
        </FormField>

        <FormField label="خط الطول (Longitude)">
          <input
            type="text"
            dir="ltr"
            value={formState.longitude}
            onChange={(e) => onFieldChange('longitude', e.target.value)}
            placeholder="31.2357"
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral text-right outline-none focus:bg-white focus:border-primary"
          />
        </FormField>
      </div>
    </DetailsSection>
  )
}

export function SpacePricingSection({ formState, onFieldChange }) {
  return (
    <DetailsSection title="المساحة والتسعير">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <FormField label="المساحة (م²)" required>
          <input
            type="number"
            required
            min="1"
            value={formState.area}
            onChange={(e) => onFieldChange('area', e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          />
        </FormField>

        <FormField label="الارتفاع (متر)">
          <input
            type="number"
            step="0.1"
            min="0"
            value={formState.height}
            onChange={(e) => onFieldChange('height', e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          />
        </FormField>

        <FormField label="السعر اليومي (جنيه)" required>
          <input
            type="number"
            required
            min="1"
            value={formState.pricePerDay}
            onChange={(e) => onFieldChange('pricePerDay', e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          />
        </FormField>

        <FormField label="الحد الأدنى للحجز (أيام)">
          <input
            type="number"
            min="1"
            value={formState.minBookingDays}
            onChange={(e) => onFieldChange('minBookingDays', e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          />
        </FormField>
      </div>
    </DetailsSection>
  )
}

export function SpaceAmenitiesSection({ selectedAmenities, onToggle }) {
  return (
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
                onChange={() => onToggle(item.key)}
                className="w-4 h-4 accent-primary cursor-pointer"
              />
              <span>{item.label}</span>
            </label>
          )
        })}
      </div>
    </DetailsSection>
  )
}
