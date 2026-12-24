import { RotateCcw } from 'lucide-react'
import SearchInput from '../ui/SearchInput'
import FilterDropdown from '../ui/FilterDropdown'

export default function ComplaintsFiltersBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  typeFilter,
  onTypeChange,
  onReset,
}) {
  const hasFilters =
    Boolean(search) || statusFilter !== 'all' || typeFilter !== 'all'

  return (
    <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="ابحث بالعنوان، اسم العميل، الهاتف، أو رقم الحجز..."
        />

        <FilterDropdown
          label="الحالة"
          value={statusFilter}
          onChange={onStatusChange}
          options={[
            { value: 'all', label: 'كل الحالات' },
            { value: 'pending', label: 'قيد المراجعة' },
            { value: 'in_progress', label: 'جاري المعالجة' },
            { value: 'resolved', label: 'تم الحل' },
            { value: 'closed', label: 'مغلقة' },
          ]}
        />

        <FilterDropdown
          label="نوع الشكوى"
          value={typeFilter}
          onChange={onTypeChange}
          options={[
            { value: 'all', label: 'الكل (عامة + مساحات)' },
            { value: 'booking', label: 'شكوى على مساحة مستأجرة' },
            { value: 'general', label: 'شكوى عامة' },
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

