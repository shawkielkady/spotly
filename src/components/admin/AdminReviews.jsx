import { useState } from 'react'
import AdminPageHeader from './ui/AdminPageHeader'
import ConfirmDialog from './ui/ConfirmDialog'
import Pagination from '../../shared components/ui/Pagination'
import ReviewsFiltersBar from './reviews/ReviewsFiltersBar'
import ReviewsTable from './reviews/ReviewsTable'
import ReviewDetailsModal from './reviews/ReviewDetailsModal'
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

      <ReviewsFiltersBar
        search={search}
        onSearchChange={setSearch}
        ratingFilter={ratingFilter}
        onRatingChange={setRatingFilter}
        visibilityFilter={visibilityFilter}
        onVisibilityChange={setVisibilityFilter}
      />

      <ReviewsTable
        reviews={filteredReviews}
        onView={setSelectedReview}
        onToggleVisibility={toggleVisibility}
        onDeleteRequest={setDeleteTarget}
      />

      <Pagination
        currentPage={1}
        totalPages={2}
        totalLabel={`عرض ${filteredReviews.length} من أصل ${reviews.length} تقييمات`}
      />

      <ReviewDetailsModal
        review={selectedReview}
        onToggleVisibility={toggleVisibility}
        onDeleteRequest={setDeleteTarget}
        onClose={() => setSelectedReview(null)}
      />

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
