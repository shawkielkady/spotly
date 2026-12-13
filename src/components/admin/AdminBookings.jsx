import { AlertCircle, Loader2, RefreshCw } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import Pagination from '../../shared components/ui/Pagination'
import BookingsFiltersBar from './bookings/BookingsFiltersBar'
import BookingsTable from './bookings/BookingsTable'
import { useAdminBookings } from './bookings/useAdminBookings'

export default function AdminBookings() {
  const {
    bookings,
    filteredBookings,
    pagination,
    loading,
    error,
    page,
    setPage,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    dateFilter,
    setDateFilter,
    sortBy,
    setSortBy,
    refresh,
  } = useAdminBookings()

  const totalPages = Math.max(1, pagination?.totalPages || 1)
  const totalCount = pagination?.total ?? bookings.length

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'الحجوزات' },
        ]}
        title="إدارة الحجوزات"
        description="متابعة طلبات الحجز والموافقة عليها أو رفضها (مراجعة المدفوعات تتم بشكل منفصل في قسم المدفوعات)."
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

      <BookingsFiltersBar
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        dateFilter={dateFilter}
        onDateChange={setDateFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-danger">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading && bookings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
          <Loader2 size={28} className="animate-spin text-primary" />
          <span className="text-sm font-bold">جاري تحميل الحجوزات...</span>
        </div>
      ) : (
        <BookingsTable bookings={filteredBookings} />
      )}

      {totalCount > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          totalLabel={`عرض ${filteredBookings.length} من أصل ${totalCount} حجوزات`}
        />
      )}
    </div>
  )
}
