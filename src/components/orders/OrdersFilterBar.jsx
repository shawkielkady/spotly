import { Search } from 'lucide-react'

const TAB_DEFINITIONS = [
  { id: 'all', label: 'الكل' },
  { id: 'pending', label: 'قيد المراجعة' },
  { id: 'approved', label: 'مقبولة' },
  { id: 'completed', label: 'مكتملة' },
  { id: 'cancelled', label: 'ملغية' },
  { id: 'rejected', label: 'مرفوضة' },
]

export default function OrdersFilterBar({
  statusFilter = 'all',
  onStatusChange,
  search = '',
  onSearchChange,
  counts = {},
}) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      {/* Status Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {TAB_DEFINITIONS.map((tab) => {
          const isActive = statusFilter === tab.id
          const count = counts[tab.id] ?? 0
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onStatusChange?.(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-linear-to-br from-primary to-tertiary text-white shadow-[0_4px_10px_rgba(108,99,255,0.25)]'
                  : 'bg-neutral-50 text-neutral-600 hover:bg-primary-50 hover:text-primary'
              }`}
            >
              {tab.label} ({count})
            </button>
          )
        })}
      </div>

      {/* Search Input */}
      <div className="relative flex items-center w-full lg:w-72">
        <Search
          size={16}
          className="absolute start-3.5 text-neutral-400 pointer-events-none"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="ابحث برقم الحجز أو اسم المساحة..."
          className="w-full h-10 ps-10 pe-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15 transition-all"
        />
      </div>
    </div>
  )
}
