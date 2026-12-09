import {
  Building2,
  Edit3,
  LayoutGrid,
  Loader2,
  PartyPopper,
  Power,
  Store,
  Tag,
} from 'lucide-react'
import DataTable from '../ui/DataTable'
import StatusBadge from '../ui/StatusBadge'

const ICON_MAP = {
  Store,
  Tag,
  LayoutGrid,
  Building2,
  PartyPopper,
}

export default function CategoriesTable({
  categories,
  loading = false,
  togglingId = null,
  onEdit,
  onToggleStatus,
}) {
  if (loading && categories.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs p-12 flex flex-col items-center justify-center gap-2 text-neutral-500">
        <Loader2 size={24} className="animate-spin text-primary" />
        <span className="text-xs sm:text-sm font-bold">
          جاري تحميل التصنيفات...
        </span>
      </div>
    )
  }

  const columns = [
    {
      key: 'name',
      label: 'التصنيف',
      render: (row) => {
        const Icon = ICON_MAP[row.icon] || Store
        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary flex items-center justify-center shrink-0">
              <Icon size={18} />
            </div>
            <div>
              <span className="block font-extrabold text-neutral">{row.name}</span>
              <span
                className="block text-[11px] font-medium text-neutral-400"
                dir="ltr"
              >
                /{row.slug}
              </span>
            </div>
          </div>
        )
      },
    },
    {
      key: 'description',
      label: 'الوصف',
      render: (row) => (
        <p className="text-xs font-medium text-neutral-600 line-clamp-2 max-w-xs">
          {row.description || '—'}
        </p>
      ),
    },
    {
      key: 'spacesCount',
      label: 'المساحات المرتبطة',
      render: (row) => (
        <span className="font-extrabold text-neutral">
          {row.spacesCount} مساحة
        </span>
      ),
    },
    {
      key: 'sortOrder',
      label: 'الترتيب',
      render: (row) => (
        <span className="inline-flex w-7 h-7 rounded-lg bg-neutral-100 text-neutral text-xs font-extrabold items-center justify-center">
          {row.sortOrder}
        </span>
      ),
    },
    {
      key: 'isActive',
      label: 'الحالة',
      render: (row) => (
        <StatusBadge status={row.isActive ? 'active' : 'inactive'} />
      ),
    },
    {
      key: 'actions',
      label: 'إجراءات',
      render: (row) => {
        const isToggling = togglingId === row.id
        return (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onEdit(row)}
              title="تعديل"
              className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center hover:bg-primary-100 cursor-pointer"
            >
              <Edit3 size={14} />
            </button>
            <button
              type="button"
              disabled={isToggling}
              onClick={() => onToggleStatus(row)}
              title={row.isActive ? 'تعطيل' : 'تفعيل'}
              className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer disabled:opacity-50 ${
                row.isActive
                  ? 'bg-neutral-100 text-neutral-600 hover:bg-red-50 hover:text-danger'
                  : 'bg-secondary-50 text-secondary-700 hover:bg-secondary-100'
              }`}
            >
              {isToggling ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Power size={14} />
              )}
            </button>
          </div>
        )
      },
    },
  ]

  return (
    <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
      <DataTable columns={columns} data={categories} />
    </div>
  )
}
