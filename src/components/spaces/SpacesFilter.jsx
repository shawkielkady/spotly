import { Search, SlidersHorizontal } from 'lucide-react'

export default function SpacesFilter({
  filters,
  categories = [],
  cities = [],
  districts = [],
  onFilterChange,
  onApply,
  onReset,
}) {
  return (
    <aside className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-xs">
      <form onSubmit={onApply} className="space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
          <div className="flex items-center gap-2 text-base font-extrabold text-neutral">
            <SlidersHorizontal size={18} className="text-primary" />
            <span>تصفية النتائج</span>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-bold text-primary hover:text-tertiary cursor-pointer"
          >
            إعادة تعيين
          </button>
        </div>

        {/* Search */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-neutral">
            البحث بالكلمة
          </label>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            placeholder="ابحث باسم المساحة أو العنوان..."
            className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          />
        </div>

        {/* City */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-neutral">المدينة</label>
          <select
            value={filters.city}
            onChange={(e) => onFilterChange('city', e.target.value)}
            className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:border-primary"
          >
            <option value="">كل المدن</option>
            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </select>
        </div>

        {/* District */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-neutral">المنطقة</label>
          <select
            value={filters.district}
            onChange={(e) => onFilterChange('district', e.target.value)}
            className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:border-primary"
          >
            <option value="">جميع المناطق</option>
            {districts.map((dist) => (
              <option key={dist.id} value={dist.id}>
                {dist.name}
              </option>
            ))}
          </select>
        </div>

        {/* Category (Single ObjectId per API Doc) */}
        <div className="space-y-2.5">
          <span className="block text-xs font-bold text-neutral">التصنيف</span>
          <div className="space-y-2">
            <label className="flex items-center gap-2.5 text-xs font-semibold text-neutral-700 cursor-pointer">
              <input
                type="radio"
                name="space-category"
                checked={filters.category === ''}
                onChange={() => onFilterChange('category', '')}
                className="w-4 h-4 accent-primary cursor-pointer"
              />
              <span>جميع التصنيفات</span>
            </label>
            {categories.map((cat) => (
              <label
                key={cat.id}
                className="flex items-center gap-2.5 text-xs font-semibold text-neutral-700 cursor-pointer"
              >
                <input
                  type="radio"
                  name="space-category"
                  checked={String(filters.category) === String(cat.id)}
                  onChange={() => onFilterChange('category', String(cat.id))}
                  className="w-4 h-4 accent-primary cursor-pointer"
                />
                <span>{cat.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range (min_price & max_price per API Doc) */}
        <div className="space-y-1.5">
          <span className="block text-xs font-bold text-neutral">
            نطاق السعر اليومي (جنيه)
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="number"
              min="0"
              placeholder="الحد الأدنى"
              value={filters.minPrice}
              onChange={(e) => onFilterChange('minPrice', e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-xs font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
            />
            <input
              type="number"
              min="0"
              placeholder="الحد الأقصى"
              value={filters.maxPrice}
              onChange={(e) => onFilterChange('maxPrice', e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-xs font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
            />
          </div>
        </div>

        {/* Apply Filter Button */}
        <button
          type="submit"
          className="w-full h-11 rounded-xl bg-linear-to-br from-primary to-tertiary text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(108,99,255,0.28)] hover:shadow-[0_8px_20px_rgba(108,99,255,0.36)] active:scale-98 transition-all cursor-pointer"
        >
          <Search size={16} />
          <span>تطبيق الفلتر</span>
        </button>
      </form>
    </aside>
  )
}
