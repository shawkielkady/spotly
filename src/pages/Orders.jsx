import {
  AlertCircle,
  CalendarCheck,
  CalendarX2,
  CheckCircle2,
  Loader2,
  Star,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import OrdersHeader from '../components/orders/OrdersHeader'
import OrdersFilterBar from '../components/orders/OrdersFilterBar'
import OrderCard from '../components/orders/OrderCard'
import Pagination from '../shared components/ui/Pagination'
import MyReviewsSection from '../components/reviews/MyReviewsSection'
import CreateReviewModal from '../components/reviews/CreateReviewModal'
import { useOrders } from '../components/orders/useOrders'

export default function Orders() {
  const {
    activeTab,
    setActiveTab,
    bookings,
    filteredOrders,
    counts,
    pagination,
    loading,
    cancellingId,
    error,
    page,
    setPage,
    statusFilter,
    setStatusFilter,
    search,
    setSearch,
    handleCancel,
    myReviews,
    myReviewsPagination,
    myReviewsLoading,
    reviewsPage,
    setReviewsPage,
    reviewedBookingIds,
    reviewTargetBooking,
    reviewSubmitting,
    reviewError,
    reviewSuccess,
    handleOpenReview,
    handleCloseReview,
    handleSubmitReview,
  } = useOrders()

  const totalPages = Math.max(1, pagination?.totalPages || 1)
  const totalCount = pagination?.total ?? bookings.length
  const myReviewsCount = myReviewsPagination?.total ?? myReviews.length

  return (
    <div className="w-full min-h-screen bg-page/60 py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <OrdersHeader />

        {/* Dashboard Section Tabs: Bookings & My Reviews */}
        <div className="inline-flex items-center gap-2 p-1.5 rounded-2xl bg-white border border-neutral-100 shadow-xs mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('bookings')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'bookings'
                ? 'bg-linear-to-br from-primary to-tertiary text-white shadow-xs'
                : 'text-neutral-600 hover:bg-primary-50 hover:text-primary'
            }`}
          >
            <CalendarCheck size={16} />
            <span>حجوزاتي ({totalCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('reviews')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'reviews'
                ? 'bg-linear-to-br from-primary to-tertiary text-white shadow-xs'
                : 'text-neutral-600 hover:bg-primary-50 hover:text-primary'
            }`}
          >
            <Star size={16} />
            <span>تقييماتي ({myReviewsCount})</span>
          </button>
        </div>

        {reviewSuccess && (
          <div className="mb-4 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-emerald-700">
            <CheckCircle2 size={18} className="shrink-0" />
            <span>{reviewSuccess}</span>
          </div>
        )}

        {activeTab === 'reviews' ? (
          <MyReviewsSection
            reviews={myReviews}
            pagination={myReviewsPagination}
            loading={myReviewsLoading}
            page={reviewsPage}
            onPageChange={setReviewsPage}
          />
        ) : (
          <>
            <OrdersFilterBar
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              search={search}
              onSearchChange={setSearch}
              counts={counts}
            />

            {error && (
              <div className="mb-4 rounded-2xl bg-red-50 border border-red-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-danger">
                <AlertCircle size={18} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {loading && bookings.length === 0 ? (
              <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
                <Loader2 size={28} className="animate-spin text-primary" />
                <span className="text-sm font-bold">جاري تحميل حجوزاتك...</span>
              </div>
            ) : filteredOrders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center space-y-3">
                <CalendarX2 size={32} className="mx-auto text-neutral-400" />
                <h2 className="text-base font-extrabold text-neutral">
                  لا توجد حجوزات مطابقة
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 font-medium">
                  يمكنك استكشاف المساحات التجارية المتاحة وتقديم طلب حجز جديد.
                </p>
                <div className="pt-2">
                  <Link
                    to="/spaces"
                    className="inline-flex px-4 py-2 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold"
                  >
                    استكشف المساحات
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onCancel={handleCancel}
                    isCancelling={cancellingId === order.id}
                    onReview={handleOpenReview}
                    hasReviewed={reviewedBookingIds.has(String(order.id))}
                  />
                ))}
              </div>
            )}

            {totalCount > 0 && (
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
                totalLabel={`عرض ${filteredOrders.length} من أصل ${totalCount} حجز`}
              />
            )}
          </>
        )}

        <CreateReviewModal
          key={reviewTargetBooking?.id || 'closed'}
          isOpen={Boolean(reviewTargetBooking)}
          booking={reviewTargetBooking}
          submitting={reviewSubmitting}
          error={reviewError}
          onSubmit={handleSubmitReview}
          onClose={handleCloseReview}
        />
      </div>
    </div>
  )
}
