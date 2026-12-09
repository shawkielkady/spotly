import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, Plus } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import ConfirmDialog from './ui/ConfirmDialog'
import Pagination from '../../shared components/ui/Pagination'
import SpacesFiltersBar from './spaces/SpacesFiltersBar'
import SpacesTable from './spaces/SpacesTable'
import useAdminSpaces from './spaces/useAdminSpaces'

export default function AdminSpaces() {
  const {
    spaces,
    pagination,
    loading,
    error,
    categories,
    cities,
    page,
    setPage,
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    cityFilter,
    setCityFilter,
    sortBy,
    setSortBy,
    hasActiveFilters,
    resetFilters,
    togglingId,
    handleToggleFeatured,
    handleChangeStatus,
    handleArchiveSpace,
  } = useAdminSpaces()

  const [archiveTarget, setArchiveTarget] = useState(null)

  const handleConfirmArchive = async () => {
    if (!archiveTarget) return
    await handleArchiveSpace(archiveTarget)
    setArchiveTarget(null)
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المساحات التجارية' },
        ]}
        title="إدارة المساحات التجارية"
        description="عرض وتصفية وتعديل المساحات التجارية، مع التحكم في النشر والتمييز."
        actions={
          <Link
            to="/admin/spaces/create"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold transition-colors"
          >
            <Plus size={16} />
            <span>إضافة مساحة جديدة</span>
          </Link>
        }
      />

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200/70 flex items-center gap-2 text-xs sm:text-sm font-bold text-danger">
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <SpacesFiltersBar
        search={search}
        onSearchChange={setSearch}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        cityFilter={cityFilter}
        onCityChange={setCityFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        categories={categories}
        cities={cities}
        hasActiveFilters={hasActiveFilters}
        onReset={resetFilters}
      />

      <SpacesTable
        spaces={spaces}
        loading={loading}
        togglingId={togglingId}
        onToggleFeatured={handleToggleFeatured}
        onChangeStatus={handleChangeStatus}
        onArchiveRequest={setArchiveTarget}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={pagination.currentPage || page}
          totalPages={pagination.totalPages}
          totalLabel={`عرض ${spaces.length} من أصل ${pagination.totalItems ?? spaces.length} مساحات`}
          onPageChange={setPage}
        />
      )}

      <ConfirmDialog
        isOpen={Boolean(archiveTarget)}
        title="أرشفة المساحة التجارية"
        description={`هل أنت متأكد من رغبتك في أرشفة "${archiveTarget?.title}"؟ لن تظهر للعملاء بعد الأرشفة.`}
        confirmLabel="أرشفة المساحة"
        onConfirm={handleConfirmArchive}
        onClose={() => setArchiveTarget(null)}
      />
    </div>
  )
}
