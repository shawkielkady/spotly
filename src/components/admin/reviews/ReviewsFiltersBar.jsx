import { RotateCcw } from 'lucide-react'
import SearchInput from '../ui/SearchInput'
import FilterDropdown from '../ui/FilterDropdown'

export default function ReviewsFiltersBar({
  search,
  onSearchChange,
  ratingFilter,
  onRatingChange,
  visibilityFilter,
  onVisibilityChange,
  onReset,
}) {
  const hasFilters =
    Boolean(search) || ratingFilter !== 'all' || visibilityFilter !== 'all'

  return (
    <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="ابحث باسم العميل، المساحة، أو نص التعليق..."
        />

        <FilterDropdown
          label="التقييم"
          value={ratingFilter}
          onChange={onRatingChange}
          options={[
            { value: 'all', label: 'كل التقييمات' },
            { value: '5', label: '5 نجوم' },
            { value: '4', label: '4 نجوم' },
            { value: '3', label: '3 نجوم' },
            { value: '2', label: 'نجمتان' },
            { value: '1', label: 'نجمة واحدة' },
          ]}
        />

        <FilterDropdown
          label="حالة الظهور"
          value={visibilityFilter}
          onChange={onVisibilityChange}
          options={[
            { value: 'all', label: 'الكل' },
            { value: 'visible', label: 'ظاهر' },
            { value: 'hidden', label: 'مخفي' },
          ]}
        />
      </div>

      {hasFilters && onReset && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-500 hover:text-primary transition-colors cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>إعادة ضبط الفلاتر</span>
          </button>
        </div>
      )}
    </div>
  )
}
