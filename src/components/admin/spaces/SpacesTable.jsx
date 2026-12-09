import { Link } from 'react-router-dom'
import { Archive, Edit3, Eye, Loader2, Sparkles } from 'lucide-react'
import DataTable from '../ui/DataTable'
import RatingDisplay from '../ui/RatingDisplay'
import productImg from '../../../assets/product.png'

const STATUS_SELECT_STYLES = {
  published: 'bg-secondary-100 text-secondary-800 border-secondary-200',
  draft: 'bg-neutral-100 text-neutral-700 border-neutral-200',
  archived: 'bg-neutral-100 text-neutral-500 border-neutral-200',
}

export default function SpacesTable({
  spaces,
  loading = false,
  togglingId = null,
  onToggleFeatured,
  onChangeStatus,
  onArchiveRequest,
}) {
  if (loading && spaces.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs p-12 flex flex-col items-center justify-center gap-2 text-neutral-500">
        <Loader2 size={24} className="animate-spin text-primary" />
        <span className="text-xs sm:text-sm font-bold">
          جاري تحميل المساحات...
        </span>
      </div>
    )
  }

  const columns = [
    {
      key: 'title',
      label: 'المساحة',
      render: (row) => (
        <div className="flex items-center gap-3 min-w-52">
          <img
            src={row.coverImage || productImg}
            alt={row.title}
            className="w-12 h-12 rounded-xl object-cover shrink-0 bg-neutral-100"
          />
          <div className="min-w-0">
            <Link
              to={`/admin/spaces/${row.id}`}
              className="font-extrabold text-neutral hover:text-primary transition-colors line-clamp-1"
            >
              {row.title}
            </Link>
            <span className="block text-[11px] font-medium text-neutral-500">
              {row.area} م²
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'categoryName',
      label: 'التصنيف',
      render: (row) => (
        <span className="font-semibold text-neutral-600 whitespace-nowrap">
          {row.categoryName || '—'}
        </span>
      ),
    },
    {
      key: 'location',
      label: 'المدينة والمنطقة',
      render: (row) => (
        <span className="font-medium text-neutral-600 whitespace-nowrap">
          {row.cityName || '—'}
          {row.districtName ? `، ${row.districtName}` : ''}
        </span>
      ),
    },
    {
      key: 'pricePerDay',
      label: 'السعر اليومي',
      render: (row) => (
        <span className="font-extrabold text-primary whitespace-nowrap">
          {row.pricePerDay.toLocaleString()} ج.م
        </span>
      ),
    },
    {
      key: 'rating',
      label: 'التقييم',
      render: (row) => (
        <RatingDisplay rating={row.rating} count={row.reviewsCount} />
      ),
    },
    {
      key: 'status',
      label: 'حالة النشر',
      render: (row) => {
        const isBusy = togglingId === row.id
        const selectStyle =
          STATUS_SELECT_STYLES[row.status] || STATUS_SELECT_STYLES.draft
        return (
          <select
            aria-label={`حالة نشر ${row.title}`}
            value={row.status}
            disabled={isBusy}
            onChange={(e) => onChangeStatus(row, e.target.value)}
            className={`h-8 px-2.5 rounded-lg border text-[11px] font-bold outline-none cursor-pointer disabled:opacity-50 ${selectStyle}`}
          >
            <option value="draft">مسودة (Draft)</option>
            <option value="published">منشورة (Published)</option>
            <option value="archived">مؤرشفة (Archived)</option>
          </select>
        )
      },
    },
    {
      key: 'isFeatured',
      label: 'مميزة',
      render: (row) => {
        const eligible = row.status === 'published'
        const isBusy = togglingId === row.id
        return (
          <button
            type="button"
            disabled={!eligible || isBusy}
            onClick={() => onToggleFeatured(row)}
            title={
              eligible
                ? 'تبديل حالة التمييز'
                : 'المساحات المنشورة فقط يمكن تمييزها'
            }
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
              !eligible
                ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                : row.isFeatured
                  ? 'bg-primary-100 text-primary hover:bg-primary-200 cursor-pointer'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-primary-50 hover:text-primary cursor-pointer'
            }`}
          >
            {isBusy ? (
              <Loader2 size={12} className="animate-spin" />
            ) : (
              <Sparkles size={12} />
            )}
            <span>{row.isFeatured ? 'مميزة' : 'عادية'}</span>
          </button>
        )
      },
    },
    {
      key: 'createdAt',
      label: 'تاريخ الإضافة',
      render: (row) => (
        <span className="text-xs font-medium text-neutral-500 whitespace-nowrap">
          {row.createdAt || '—'}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'إجراءات',
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <Link
            to={`/admin/spaces/${row.id}`}
            title="عرض التفاصيل"
            className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral flex items-center justify-center hover:bg-neutral-200 transition-colors"
          >
            <Eye size={14} />
          </Link>
          <Link
            to={`/admin/spaces/${row.id}/edit`}
            title="تعديل"
            className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center hover:bg-primary-100 transition-colors"
          >
            <Edit3 size={14} />
          </Link>
          {row.status !== 'archived' && (
            <button
              type="button"
              title="أرشفة المساحة"
              onClick={() => onArchiveRequest(row)}
              className="w-8 h-8 rounded-lg bg-red-50 text-danger flex items-center justify-center hover:bg-red-100 transition-colors cursor-pointer"
            >
              <Archive size={14} />
            </button>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
      <DataTable columns={columns} data={spaces} />
    </div>
  )
}
