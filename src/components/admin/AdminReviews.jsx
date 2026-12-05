import { useState } from 'react'
import { Eye, EyeOff, Trash2, X } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DataTable from './ui/DataTable'
import SearchInput from './ui/SearchInput'
import FilterDropdown from './ui/FilterDropdown'
import StatusBadge from './ui/StatusBadge'
import RatingDisplay from './ui/RatingDisplay'
import ConfirmDialog from './ui/ConfirmDialog'
import Pagination from '../../shared components/ui/Pagination'
import { REVIEWS_DATA } from '../../data/admin/reviewsData'

export default function AdminReviews() {
  const [reviews, setReviews] = useState(REVIEWS_DATA)
  const [search, setSearch] = useState('')
  const [ratingFilter, setRatingFilter] = useState('all')
  const [visibilityFilter, setVisibilityFilter] = useState('all')
  const [selectedReview, setSelectedReview] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filteredReviews = reviews.filter((r) => {
    if (
      search &&
      !r.clientName.includes(search) &&
      !r.spaceTitle.includes(search) &&
      !r.comment.includes(search)
    ) {
      return false
    }
    if (ratingFilter !== 'all' && String(r.rating) !== ratingFilter) return false
    if (visibilityFilter !== 'all' && r.visibility !== visibilityFilter) {
      return false
    }
    return true
  })

  const toggleVisibility = (id) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, visibility: r.visibility === 'visible' ? 'hidden' : 'visible' }
          : r
      )
    )
    if (selectedReview?.id === id) {
      setSelectedReview((prev) => ({
        ...prev,
        visibility: prev.visibility === 'visible' ? 'hidden' : 'visible',
      }))
    }
  }

  const handleConfirmDelete = () => {
    if (!deleteTarget) return
    setReviews((prev) => prev.filter((r) => r.id !== deleteTarget.id))
    if (selectedReview?.id === deleteTarget.id) setSelectedReview(null)
    setDeleteTarget(null)
  }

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
          {row.comment}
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
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedReview(row)}
            title="عرض التفاصيل"
            className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral flex items-center justify-center hover:bg-neutral-200 cursor-pointer"
          >
            <Eye size={14} />
          </button>
          <button
            type="button"
            onClick={() => toggleVisibility(row.id)}
            title={row.visibility === 'visible' ? 'إخفاء التقييم' : 'إظهار التقييم'}
            className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center hover:bg-primary-100 cursor-pointer"
          >
            {row.visibility === 'visible' ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            title="حذف التقييم"
            className="w-8 h-8 rounded-lg bg-red-50 text-danger flex items-center justify-center hover:bg-red-100 cursor-pointer"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'التقييمات' },
        ]}
        title="إدارة التقييمات والمراجعات"
        description="مراجعة تعليقات العملاء والتحكم في إظهارها أو إخفائها أو حذفها."
      />

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="ابحث باسم العميل، المساحة، أو نص التعليق..."
        />

        <FilterDropdown
          label="التقييم"
          value={ratingFilter}
          onChange={setRatingFilter}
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
          onChange={setVisibilityFilter}
          options={[
            { value: 'all', label: 'الكل' },
            { value: 'visible', label: 'ظاهر' },
            { value: 'hidden', label: 'مخفي' },
          ]}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
        <DataTable columns={columns} data={filteredReviews} />
      </div>

      <Pagination
        currentPage={1}
        totalPages={2}
        totalLabel={`عرض ${filteredReviews.length} من أصل ${reviews.length} تقييمات`}
      />

      {/* Review Details Modal */}
      {selectedReview && (
        <div
          className="fixed inset-0 z-120 flex items-center justify-center p-4 bg-neutral/50 backdrop-blur-xs"
          onClick={() => setSelectedReview(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-xl border border-neutral-100 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 className="text-base font-extrabold text-neutral">
                تفاصيل التقييم
              </h3>
              <button
                type="button"
                onClick={() => setSelectedReview(null)}
                className="p-1.5 rounded-lg text-neutral-400 hover:bg-neutral-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary text-xs font-extrabold flex items-center justify-center">
                  {selectedReview.clientInitials}
                </div>
                <div>
                  <span className="block text-sm font-extrabold text-neutral">
                    {selectedReview.clientName}
                  </span>
                  <span className="block text-[11px] text-neutral-500" dir="ltr">
                    {selectedReview.clientEmail}
                  </span>
                </div>
              </div>
              <StatusBadge status={selectedReview.visibility} />
            </div>

            <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-neutral-500">المساحة:</span>
                <span className="font-bold text-neutral">
                  {selectedReview.spaceTitle}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-500">رقم الحجز:</span>
                <span className="font-bold text-primary" dir="ltr">
                  #{selectedReview.bookingCode}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-500">التاريخ:</span>
                <span className="font-bold text-neutral">
                  {selectedReview.createdAt}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <RatingDisplay rating={selectedReview.rating} />
              <p className="text-sm font-medium text-neutral-700 leading-relaxed">
                {selectedReview.comment}
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-neutral-100">
              <button
                type="button"
                onClick={() => toggleVisibility(selectedReview.id)}
                className="px-4 py-2 rounded-xl bg-primary-50 text-primary text-xs font-bold hover:bg-primary-100 cursor-pointer"
              >
                {selectedReview.visibility === 'visible'
                  ? 'إخفاء التقييم'
                  : 'إظهار التقييم'}
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(selectedReview)}
                className="px-4 py-2 rounded-xl bg-red-50 text-danger text-xs font-bold hover:bg-red-100 cursor-pointer"
              >
                حذف التقييم
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="حذف التقييم"
        description={`هل أنت متأكد من حذف تقييم العميل "${deleteTarget?.clientName}"؟`}
        confirmLabel="حذف التقييم"
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  )
}

