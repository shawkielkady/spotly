import { Eye, EyeOff, Loader2, Trash2 } from 'lucide-react'
import DataTable from '../ui/DataTable'
import StatusBadge from '../ui/StatusBadge'
import RatingDisplay from '../ui/RatingDisplay'

export default function ReviewsTable({
  reviews,
  onView,
  onToggleVisibility,
  onDeleteRequest,
  togglingId = null,
}) {
  const columns = [
    {
      key: 'clientName',
      label: 'العميل',
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-primary-100 text-primary text-xs font-extrabold flex items-center justify-center shrink-0">
            {row.clientInitials}
          </div>
          <span className="font-bold text-neutral whitespace-nowrap">
            {row.clientName}
          </span>
        </div>
      ),
    },
    {
      key: 'spaceTitle',
      label: 'المساحة',
      render: (row) => (
        <span className="font-semibold text-neutral-700 line-clamp-1 max-w-48">
          {row.spaceTitle}
        </span>
      ),
    },
    {
      key: 'rating',
      label: 'التقييم',
      render: (row) => <RatingDisplay rating={row.rating} />,
    },
    {
      key: 'comment',
      label: 'التعليق',
      render: (row) => (
        <p className="text-xs font-medium text-neutral-600 line-clamp-1 max-w-60">
          {row.comment || '—'}
        </p>
      ),
    },
    {
      key: 'visibility',
      label: 'حالة الظهور',
      render: (row) => <StatusBadge status={row.visibility} />,
    },
    {
      key: 'createdAt',
      label: 'التاريخ',
      render: (row) => (
        <span className="text-xs text-neutral-500 whitespace-nowrap">
          {row.createdAt}
        </span>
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
              onClick={() => onView(row)}
              title="عرض التفاصيل"
              className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral flex items-center justify-center hover:bg-neutral-200 cursor-pointer"
            >
              <Eye size={14} />
            </button>
            <button
              type="button"
              onClick={() => onToggleVisibility(row)}
              disabled={isToggling}
              title={row.isVisible ? 'إخفاء التقييم' : 'إظهار التقييم'}
              className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center hover:bg-primary-100 cursor-pointer disabled:opacity-60"
            >
              {isToggling ? (
                <Loader2 size={14} className="animate-spin" />
              ) : row.isVisible ? (
                <EyeOff size={14} />
              ) : (
                <Eye size={14} />
              )}
            </button>
            <button
              type="button"
              onClick={() => onDeleteRequest(row)}
              title="حذف التقييم"
              className="w-8 h-8 rounded-lg bg-red-50 text-danger flex items-center justify-center hover:bg-red-100 cursor-pointer"
            >
              <Trash2 size={14} />
            </button>
          </div>
        )
      },
    },
  ]

  return (
    <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
      <DataTable
        columns={columns}
        data={reviews}
        emptyTitle="لا توجد تقييمات مطابقة"
        emptyDescription="جرّب تغيير الفلاتر لعرض تقييمات أخرى."
      />
    </div>
  )
}
