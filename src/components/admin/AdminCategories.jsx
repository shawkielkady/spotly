import { AlertCircle, Plus } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import Pagination from '../../shared components/ui/Pagination'
import CategoriesTable from './categories/CategoriesTable'
import CategoryFormModal from './categories/CategoryFormModal'
import useAdminCategories from './categories/useAdminCategories'

export default function AdminCategories() {
  const {
    categories,
    pagination,
    loading,
    submitting,
    error,
    page,
    setPage,
    isModalOpen,
    isEditing,
    formState,
    setFormState,
    togglingId,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSubmit,
    handleToggleStatus,
  } = useAdminCategories()

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'التصنيفات' },
        ]}
        title="إدارة التصنيفات"
        description="تنظيم أنواع المساحات التجارية وترتيب ظهورها وحالة تفعيلها."
        actions={
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
          >
            <Plus size={16} />
            <span>إضافة تصنيف</span>
          </button>
        }
      />

      {error && !isModalOpen && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200/70 flex items-center gap-2 text-xs sm:text-sm font-bold text-danger">
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <CategoriesTable
        categories={categories}
        loading={loading}
        togglingId={togglingId}
        onEdit={openEditModal}
        onToggleStatus={handleToggleStatus}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={pagination.currentPage || page}
          totalPages={pagination.totalPages}
          totalLabel={`عرض ${categories.length} من أصل ${pagination.total ?? categories.length} تصنيفات`}
          onPageChange={setPage}
        />
      )}

      <CategoryFormModal
        isOpen={isModalOpen}
        isEditing={isEditing}
        formState={formState}
        submitting={submitting}
        error={error}
        onChange={setFormState}
        onSubmit={handleSubmit}
        onClose={closeModal}
      />
    </div>
  )
}
