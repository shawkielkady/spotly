import { AlertCircle, CalendarX2, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import OrdersHeader from '../components/orders/OrdersHeader'
import OrdersFilterBar from '../components/orders/OrdersFilterBar'
import OrderCard from '../components/orders/OrderCard'
import Pagination from '../shared components/ui/Pagination'
import { useOrders } from '../components/orders/useOrders'

export default function Orders() {
  const {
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
  } = useOrders()

  const totalPages = Math.max(1, pagination?.totalPages || 1)
  const totalCount = pagination?.total ?? bookings.length

  return (
    <div className="w-full min-h-screen bg-page/60 py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <OrdersHeader />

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
                to="/explore"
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
      </div>
    </div>
  )
}
