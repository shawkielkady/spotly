import SearchInput from '../ui/SearchInput'

const STATUS_FILTERS = [
  { value: 'all', label: 'الكل' },
  { value: 'pending_verification', label: 'بانتظار التحقق' },
  { value: 'verified', label: 'تم التحقق' },
  { value: 'rejected', label: 'مرفوض' },
]

export default function PaymentsFiltersBar({
  statusFilter,
  onStatusChange,
  search,
  onSearchChange,
}) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => onStatusChange(f.value)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              statusFilter === f.value
                ? 'bg-primary text-white shadow-xs'
                : 'bg-neutral-50 text-neutral-600 hover:bg-primary-50 hover:text-primary'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <SearchInput
        value={search}
        onChange={onSearchChange}
        placeholder="ابحث برقم الدفع، الحجز، أو العميل..."
        className="w-full md:w-72"
      />
    </div>
  )
}

