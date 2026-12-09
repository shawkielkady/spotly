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
}) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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
          { value: 'bookings', label: 'الأكثر حجوزات' },
          { value: 'name', label: 'الاسم (أ - ي)' },
        ]}
      />
    </div>
  )
}

