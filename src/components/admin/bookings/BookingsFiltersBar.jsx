import SearchInput from '../ui/SearchInput'
import FilterDropdown from '../ui/FilterDropdown'

export default function BookingsFiltersBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  dateFilter,
  onDateChange,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <SearchInput
        value={search}
        onChange={onSearchChange}
        placeholder="ابحث برقم الحجز، العميل، أو المساحة..."
      />

      <FilterDropdown
        label="حالة الحجز"
        value={statusFilter}
        onChange={onStatusChange}
        options={[
          { value: 'all', label: 'كل الحالات' },
          { value: 'pending', label: 'قيد المراجعة' },
          { value: 'approved', label: 'مقبول' },
          { value: 'rejected', label: 'مرفوض' },
          { value: 'cancelled', label: 'ملغي' },
          { value: 'completed', label: 'مكتمل' },
        ]}
      />

      <input
        type="date"
        aria-label="تاريخ البدء من"
        value={dateFilter}
        onChange={(e) => onDateChange(e.target.value)}
        className="h-10 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
      />

      <FilterDropdown
        label="الترتيب"
        value={sortBy}
        onChange={onSortChange}
        options={[
          { value: 'newest', label: 'الأحدث أولاً' },
          { value: 'total_desc', label: 'الأعلى قيمة' },
          { value: 'total_asc', label: 'الأقل قيمة' },
        ]}
      />
    </div>
  )
}

