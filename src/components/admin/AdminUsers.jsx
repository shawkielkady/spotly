import { AlertCircle, Loader2, RefreshCw } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import Pagination from '../../shared components/ui/Pagination'
import UsersFiltersBar from './users/UsersFiltersBar'
import UsersTable from './users/UsersTable'
import { useAdminUsers } from './users/useAdminUsers'

export default function AdminUsers() {
  const {
    users,
    pagination,
    loading,
    togglingId,
    error,
    page,
    setPage,
    search,
    roleFilter,
    statusFilter,
    sortBy,
    handleSearchChange,
    handleRoleChange,
    handleStatusChange,
    handleSortChange,
    handleResetFilters,
    handleToggleStatus,
    refresh,
  } = useAdminUsers()

  const totalPages = Math.max(1, pagination?.totalPages || 1)
  const totalCount = pagination?.total ?? users.length

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المستخدمون' },
        ]}
        title="إدارة المستخدمين"
        description="عرض حسابات العملاء ومديري المنصة والتحكم في حالة تفعيل الحسابات."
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

      <UsersFiltersBar
        search={search}
        onSearchChange={handleSearchChange}
        roleFilter={roleFilter}
        onRoleChange={handleRoleChange}
        statusFilter={statusFilter}
        onStatusChange={handleStatusChange}
        sortBy={sortBy}
        onSortChange={handleSortChange}
        onReset={handleResetFilters}
      />

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-danger">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading && users.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
          <Loader2 size={28} className="animate-spin text-primary" />
          <span className="text-sm font-bold">جاري تحميل المستخدمين...</span>
        </div>
      ) : (
        <UsersTable
          users={users}
          onToggleStatus={handleToggleStatus}
          togglingId={togglingId}
        />
      )}

      {totalCount > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          totalLabel={`عرض ${users.length} من أصل ${totalCount} مستخدمين`}
        />
      )}
    </div>
  )
}
