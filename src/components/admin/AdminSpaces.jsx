import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Edit3, Eye, Plus, Sparkles, Trash2 } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DataTable from './ui/DataTable'
import SearchInput from './ui/SearchInput'
import FilterDropdown from './ui/FilterDropdown'
import StatusBadge from './ui/StatusBadge'
import RatingDisplay from './ui/RatingDisplay'
import ConfirmDialog from './ui/ConfirmDialog'
import Pagination from '../../shared components/ui/Pagination'
import { SPACES_DATA } from '../../data/admin/spacesData'
import { CATEGORIES_DATA } from '../../data/admin/categoriesData'
import { CITIES_DATA } from '../../data/admin/locationsData'

export default function AdminSpaces() {
  const [spaces, setSpaces] = useState(SPACES_DATA)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [cityFilter, setCityFilter] = useState('all')
  const [featuredFilter, setFeaturedFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filteredSpaces = spaces
    .filter((s) => {
      if (
        search &&
        !s.title.includes(search) &&
        !s.cityName.includes(search) &&
        !s.districtName.includes(search)
      ) {
        return false
      }
      if (statusFilter !== 'all' && s.status !== statusFilter) return false
      if (categoryFilter !== 'all' && String(s.categoryId) !== categoryFilter) {
        return false
      }
      if (cityFilter !== 'all' && String(s.cityId) !== cityFilter) return false
      if (featuredFilter === 'featured' && !s.isFeatured) return false
      if (featuredFilter === 'standard' && s.isFeatured) return false
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'price_asc') return a.pricePerDay - b.pricePerDay
      if (sortBy === 'price_desc') return b.pricePerDay - a.pricePerDay
      if (sortBy === 'rating') return b.rating - a.rating
      return b.createdAt.localeCompare(a.createdAt)
    })

  const handleToggleFeatured = (space) => {
    if (space.status !== 'published') return
    setSpaces((prev) =>
      prev.map((item) =>
        item.id === space.id ? { ...item, isFeatured: !item.isFeatured } : item
      )
    )
  }

  const handleConfirmDelete = () => {
    if (!deleteTarget) return
    setSpaces((prev) => prev.filter((item) => item.id !== deleteTarget.id))
    setDeleteTarget(null)
  }

  const columns = [
    {
      key: 'title',
      label: 'المساحة',
      render: (row) => (
        <div className="flex items-center gap-3 min-w-52">
          <img
            src={row.coverImage}
            alt={row.title}
            className="w-12 h-12 rounded-xl object-cover shrink-0 bg-neutral-100"
          />
          <div className="min-w-0">
            <Link
              to={`/admin/spaces/${row.id}`}
              className="font-extrabold text-neutral hover:text-primary transition-colors line-clamp-1"
            >
              {row.title}
            </Link>
            <span className="block text-[11px] font-medium text-neutral-500">
              {row.area} م²
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'categoryName',
      label: 'التصنيف',
      render: (row) => (
        <span className="font-semibold text-neutral-600 whitespace-nowrap">
          {row.categoryName}
        </span>
      ),
    },
    {
      key: 'location',
      label: 'المدينة والمنطقة',
      render: (row) => (
        <span className="font-medium text-neutral-600 whitespace-nowrap">
          {row.cityName}، {row.districtName}
        </span>
      ),
    },
    {
      key: 'pricePerDay',
      label: 'السعر اليومي',
      render: (row) => (
        <span className="font-extrabold text-primary whitespace-nowrap">
          {row.pricePerDay.toLocaleString()} ج.م
        </span>
      ),
    },
    {
      key: 'rating',
      label: 'التقييم',
      render: (row) => <RatingDisplay rating={row.rating} count={row.reviewsCount} />,
    },
    {
      key: 'status',
      label: 'الحالة',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'isFeatured',
      label: 'مميزة',
      render: (row) => {
        const eligible = row.status === 'published'
        return (
          <button
            type="button"
            disabled={!eligible}
            onClick={() => handleToggleFeatured(row)}
            title={
              eligible
                ? 'تبديل حالة التمييز'
                : 'المساحات المنشورة فقط يمكن تمييزها'
            }
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
              !eligible
                ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                : row.isFeatured
                  ? 'bg-primary-100 text-primary hover:bg-primary-200 cursor-pointer'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-primary-50 hover:text-primary cursor-pointer'
            }`}
          >
            <Sparkles size={12} />
            <span>{row.isFeatured ? 'مميزة' : 'عادية'}</span>
          </button>
        )
      },
    },
    {
      key: 'createdAt',
      label: 'تاريخ الإضافة',
      render: (row) => (
        <span className="text-xs font-medium text-neutral-500 whitespace-nowrap">
          {row.createdAt}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'إجراءات',
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <Link
            to={`/admin/spaces/${row.id}`}
            title="عرض التفاصيل"
            className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral flex items-center justify-center hover:bg-neutral-200 transition-colors"
          >
            <Eye size={14} />
          </Link>
          <Link
            to={`/admin/spaces/${row.id}/edit`}
            title="تعديل"
            className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center hover:bg-primary-100 transition-colors"
          >
            <Edit3 size={14} />
          </Link>
          <button
            type="button"
            title="حذف"
            onClick={() => setDeleteTarget(row)}
            className="w-8 h-8 rounded-lg bg-red-50 text-danger flex items-center justify-center hover:bg-red-100 transition-colors cursor-pointer"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المساحات التجارية' },
        ]}
        title="إدارة المساحات التجارية"
        description="عرض وتصفية وتعديل المساحات التجارية، مع التحكم في المساحات المميزة (المنشورة فقط)."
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

      {/* Filters Bar */}
      <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="ابحث باسم المساحة أو المدينة..."
          className="lg:col-span-2"
        />

        <FilterDropdown
          label="الحالة"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: 'all', label: 'كل الحالات' },
            { value: 'published', label: 'منشورة' },
            { value: 'draft', label: 'مسودة' },
            { value: 'pending', label: 'قيد المراجعة' },
          ]}
        />

        <FilterDropdown
          label="التصنيف"
          value={categoryFilter}
          onChange={setCategoryFilter}
          options={[
            { value: 'all', label: 'كل التصنيفات' },
            ...CATEGORIES_DATA.map((c) => ({ value: String(c.id), label: c.name })),
          ]}
        />

        <FilterDropdown
          label="المدينة"
          value={cityFilter}
          onChange={setCityFilter}
          options={[
            { value: 'all', label: 'كل المدن' },
            ...CITIES_DATA.map((c) => ({ value: String(c.id), label: c.name })),
          ]}
        />

        <div className="flex gap-2">
          <FilterDropdown
            label="التمييز"
            value={featuredFilter}
            onChange={setFeaturedFilter}
            className="flex-1"
            options={[
              { value: 'all', label: 'الكل' },
              { value: 'featured', label: 'المميزة' },
              { value: 'standard', label: 'العادية' },
            ]}
          />
          <FilterDropdown
            label="الترتيب"
            value={sortBy}
            onChange={setSortBy}
            className="flex-1"
            options={[
              { value: 'newest', label: 'الأحدث' },
              { value: 'price_asc', label: 'الأقل سعراً' },
              { value: 'price_desc', label: 'الأعلى سعراً' },
              { value: 'rating', label: 'الأعلى تقييماً' },
            ]}
          />
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
        <DataTable columns={columns} data={filteredSpaces} />
      </div>

      <Pagination
        currentPage={1}
        totalPages={3}
        totalLabel={`عرض ${filteredSpaces.length} من أصل ${spaces.length} مساحات`}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="حذف المساحة التجارية"
        description={`هل أنت متأكد من رغبتك في حذف "${deleteTarget?.title}"؟ هذا الإجراء للعرض الاستاتيك فقط.`}
        confirmLabel="حذف المساحة"
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  )
}
