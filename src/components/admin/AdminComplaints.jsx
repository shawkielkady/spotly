import { AlertCircle, Loader2, RefreshCw } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import Pagination from '../../shared components/ui/Pagination'
import ComplaintsStatsBar from './complaints/ComplaintsStatsBar'
import ComplaintsFiltersBar from './complaints/ComplaintsFiltersBar'
import ComplaintsTable from './complaints/ComplaintsTable'
import { useAdminComplaints } from './complaints/useAdminComplaints'

export default function AdminComplaints() {
  const {
    complaints,
    filteredComplaints,
    pagination,
    loading,
    error,
    page,
    setPage,
    statusFilter,
    handleStatusChange,
    typeFilter,
    setTypeFilter,
    search,
    setSearch,
    handleReset,
    refresh,
  } = useAdminComplaints()

  const totalPages = Math.max(1, pagination?.totalPages || 1)
  const totalCount = pagination?.total ?? complaints.length

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'الشكاوى' },
        ]}
        title="إدارة الشكاوى"
        description="متابعة شكاوى العملاء المرتبطة بالمساحات المستأجرة أو الشكاوى العامة وتحديث حالتها وملاحظاتها الداخلية."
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

      <ComplaintsStatsBar complaints={complaints} />

      <ComplaintsFiltersBar
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={handleStatusChange}
        typeFilter={typeFilter}
        onTypeChange={setTypeFilter}
        onReset={handleReset}
      />

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-danger">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading && complaints.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
          <Loader2 size={28} className="animate-spin text-primary" />
          <span className="text-sm font-bold">جاري تحميل الشكاوى...</span>
        </div>
      ) : (
        <ComplaintsTable complaints={filteredComplaints} />
      )}

      {totalCount > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          totalLabel={`عرض ${filteredComplaints.length} من أصل ${totalCount} شكاوى`}
        />
      )}
    </div>
  )
}
