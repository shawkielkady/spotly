import SearchInput from '../ui/SearchInput'
import FilterDropdown from '../ui/FilterDropdown'

export default function ReviewsFiltersBar({
  search,
  onSearchChange,
  ratingFilter,
  onRatingChange,
  visibilityFilter,
  onVisibilityChange,
}) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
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
  )
}

