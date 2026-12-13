import { AlertCircle, Loader2, RefreshCw } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import Pagination from '../../shared components/ui/Pagination'
import PaymentsFiltersBar from './payments/PaymentsFiltersBar'
import PaymentsTable from './payments/PaymentsTable'
import { useAdminPayments } from './payments/useAdminPayments'

export default function AdminPayments() {
  const {
    payments,
    filteredPayments,
    pagination,
    loading,
    error,
    page,
    setPage,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    refresh,
  } = useAdminPayments()

  const totalPages = Math.max(1, pagination?.totalPages || 1)
  const totalCount = pagination?.total ?? payments.length

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المدفوعات' },
        ]}
        title="إدارة المدفوعات (InstaPay)"
        description="مراجعة إيصالات التحويل عبر إنستاباي والتحقق منها أو رفضها بشكل مستقل عن اعتماد الحجز."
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

      <PaymentsFiltersBar
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        search={search}
        onSearchChange={setSearch}
      />

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-danger">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading && payments.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
          <Loader2 size={28} className="animate-spin text-primary" />
          <span className="text-sm font-bold">جاري تحميل المدفوعات...</span>
        </div>
      ) : (
        <PaymentsTable payments={filteredPayments} />
      )}

      {totalCount > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          totalLabel={`عرض ${filteredPayments.length} من أصل ${totalCount} عمليات دفع`}
        />
      )}
    </div>
  )
}
