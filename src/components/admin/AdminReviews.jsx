import { AlertCircle, Loader2, RefreshCw } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import ConfirmDialog from './ui/ConfirmDialog'
import Pagination from '../../shared components/ui/Pagination'
import ReviewsFiltersBar from './reviews/ReviewsFiltersBar'
import ReviewsTable from './reviews/ReviewsTable'
import ReviewDetailsModal from './reviews/ReviewDetailsModal'
import { useAdminReviews } from './reviews/useAdminReviews'

export default function AdminReviews() {
  const {
    reviews,
    filteredReviews,
    pagination,
    loading,
    submitting,
    togglingId,
    error,
    page,
    setPage,
    search,
    setSearch,
    ratingFilter,
    handleRatingChange,
    visibilityFilter,
    handleVisibilityChange,
    handleReset,
    selectedReview,
    openReviewDetails,
    closeReviewDetails,
    deleteTarget,
    setDeleteTarget,
    handleToggleVisibility,
    handleConfirmDelete,
    refresh,
  } = useAdminReviews()

  const totalPages = Math.max(1, pagination?.totalPages || 1)
  const totalCount = pagination?.total ?? reviews.length

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'التقييمات' },
        ]}
        title="إدارة التقييمات والمراجعات"
        description="مراجعة تعليقات العملاء والتحكم في إظهارها أو إخفائها أو حذفها (يتم تحديث متوسط تقييم المساحة تلقائياً)."
        actions={
          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary transition-colors cursor-pointer disabled:opacity-60"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            <span>تحديث</span>
          </button>
        }
      />

      <ReviewsFiltersBar
        search={search}
        onSearchChange={setSearch}
        ratingFilter={ratingFilter}
        onRatingChange={handleRatingChange}
        visibilityFilter={visibilityFilter}
        onVisibilityChange={handleVisibilityChange}
        onReset={handleReset}
      />

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-danger">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading && reviews.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
          <Loader2 size={28} className="animate-spin text-primary" />
          <span className="text-sm font-bold">جاري تحميل التقييمات...</span>
        </div>
      ) : (
        <ReviewsTable
          reviews={filteredReviews}
          onView={openReviewDetails}
          onToggleVisibility={handleToggleVisibility}
          onDeleteRequest={setDeleteTarget}
          togglingId={togglingId}
        />
      )}

      {totalCount > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          totalLabel={`عرض ${filteredReviews.length} من أصل ${totalCount} تقييمات`}
        />
      )}

      <ReviewDetailsModal
        review={selectedReview}
        submitting={submitting}
        onToggleVisibility={handleToggleVisibility}
        onDeleteRequest={setDeleteTarget}
        onClose={closeReviewDetails}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="حذف التقييم"
        description={`هل أنت متأكد من حذف تقييم العميل "${deleteTarget?.clientName}"؟ سيتم إعادة حساب متوسط تقييم المساحة تلقائياً.`}
        confirmLabel={submitting ? 'جاري الحذف...' : 'حذف التقييم'}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  )
}
