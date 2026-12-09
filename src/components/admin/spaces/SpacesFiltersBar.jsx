import { RotateCcw } from 'lucide-react'
import SearchInput from '../ui/SearchInput'
import FilterDropdown from '../ui/FilterDropdown'

export default function SpacesFiltersBar({
  search,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  cityFilter,
  onCityChange,
  sortBy,
  onSortChange,
  categories = [],
  cities = [],
  hasActiveFilters = false,
  onReset,
}) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-center">
      <SearchInput
        value={search}
        onChange={onSearchChange}
        placeholder="ابحث باسم المساحة أو العنوان..."
        className="lg:col-span-2"
      />

      <FilterDropdown
        label="التصنيف"
        value={categoryFilter}
        onChange={onCategoryChange}
        options={[
          { value: '', label: 'كل التصنيفات' },
          ...categories.map((c) => ({ value: String(c.id), label: c.name })),
        ]}
      />

      <FilterDropdown
        label="المدينة"
        value={cityFilter}
        onChange={onCityChange}
        options={[
          { value: '', label: 'كل المدن' },
          ...cities.map((c) => ({ value: String(c.id), label: c.name })),
        ]}
      />

      <FilterDropdown
        label="الترتيب"
        value={sortBy}
        onChange={onSortChange}
        options={[
          { value: 'newest', label: 'الأحدث' },
          { value: 'price_asc', label: 'الأقل سعراً' },
          { value: 'price_desc', label: 'الأعلى سعراً' },
        ]}
      />

      <button
        type="button"
        onClick={onReset}
        disabled={!hasActiveFilters}
        className="h-10 px-3.5 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 hover:border-primary hover:text-primary hover:bg-primary-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        <RotateCcw size={15} />
        <span>إعادة تعيين</span>
      </button>
    </div>
  )
}
