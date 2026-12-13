import { RotateCcw } from 'lucide-react'
import SearchInput from '../ui/SearchInput'
import FilterDropdown from '../ui/FilterDropdown'

export default function UsersFiltersBar({
  search,
  onSearchChange,
  roleFilter,
  onRoleChange,
  statusFilter,
  onStatusChange,
  sortBy,
  onSortChange,
  onReset,
}) {
  const hasActiveFilters =
    Boolean(search) ||
    roleFilter !== 'all' ||
    statusFilter !== 'all' ||
    sortBy !== 'newest'

  return (
    <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="ابحث بالاسم، البريد، أو الهاتف..."
        />

        <FilterDropdown
          label="الدور"
          value={roleFilter}
          onChange={onRoleChange}
          options={[
            { value: 'all', label: 'كل الأدوار' },
            { value: 'client', label: 'عميل (Client)' },
            { value: 'admin', label: 'مدير (Admin)' },
          ]}
        />

        <FilterDropdown
          label="الحالة"
          value={statusFilter}
          onChange={onStatusChange}
          options={[
            { value: 'all', label: 'كل الحالات' },
            { value: 'active', label: 'نشط' },
            { value: 'inactive', label: 'غير نشط' },
          ]}
        />

        <FilterDropdown
          label="الترتيب"
          value={sortBy}
          onChange={onSortChange}
          options={[
            { value: 'newest', label: 'الأحدث تسجيلاً' },
            { value: 'oldest', label: 'الأقدم تسجيلاً' },
            { value: 'name_asc', label: 'الاسم (أ - ي)' },
            { value: 'name_desc', label: 'الاسم (ي - أ)' },
          ]}
        />
      </div>

      {hasActiveFilters && onReset && (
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
