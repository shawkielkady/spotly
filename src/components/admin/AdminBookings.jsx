import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DataTable from './ui/DataTable'
import SearchInput from './ui/SearchInput'
import FilterDropdown from './ui/FilterDropdown'
import StatusBadge from './ui/StatusBadge'
import Pagination from '../../shared components/ui/Pagination'
import { BOOKINGS_DATA } from '../../data/admin/bookingsData'

export default function AdminBookings() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  const filteredBookings = BOOKINGS_DATA.filter((b) => {
    if (
      search &&
      !b.code.toLowerCase().includes(search.toLowerCase()) &&
      !b.clientName.includes(search) &&
      !b.spaceTitle.includes(search)
    ) {
      return false
    }
    if (statusFilter !== 'all' && b.status !== statusFilter) return false
    if (dateFilter && b.startDate < dateFilter) return false
    return true
  }).sort((a, b) => {
    if (sortBy === 'total_desc') return b.total - a.total
    if (sortBy === 'total_asc') return a.total - b.total
    return b.createdAt.localeCompare(a.createdAt)
  })

  const columns = [
    {
      key: 'code',
      label: 'رقم الحجز',
      render: (row) => (
        <Link
          to={`/admin/bookings/${row.id}`}
          className="font-extrabold text-primary hover:underline whitespace-nowrap"
          dir="ltr"
        >
          #{row.code}
        </Link>
      ),
    },
    {
      key: 'clientName',
      label: 'العميل',
      render: (row) => (
        <span className="font-bold text-neutral whitespace-nowrap">
          {row.clientName}
        </span>
      ),
    },
    {
      key: 'spaceTitle',
      label: 'المساحة',
      render: (row) => (
        <span className="font-semibold text-neutral-700 line-clamp-1 max-w-52">
          {row.spaceTitle}
        </span>
      ),
    },
    {
      key: 'period',
      label: 'فترة الحجز',
      render: (row) => (
        <div className="text-xs whitespace-nowrap">
          <span className="block font-semibold text-neutral" dir="ltr">
            {row.startDate} → {row.endDate}
          </span>
          <span className="text-neutral-500">{row.days} أيام</span>
        </div>
      ),
    },
    {
      key: 'subtotal',
      label: 'المجموع الفرعي',
      render: (row) => (
        <span className="font-medium text-neutral-600 whitespace-nowrap">
          {row.subtotal.toLocaleString()} ج.م
        </span>
      ),
    },
    {
      key: 'fees',
      label: 'الخدمة والضريبة',
      render: (row) => (
        <div className="text-[11px] text-neutral-500 whitespace-nowrap">
          <span>خدمة: {row.serviceFee.toLocaleString()}</span>
          <span className="block">ضريبة: {row.vat.toLocaleString()}</span>
        </div>
      ),
    },
    {
      key: 'total',
      label: 'الإجمالي',
      render: (row) => (
        <span className="font-extrabold text-neutral whitespace-nowrap">
          {row.total.toLocaleString()} ج.م
        </span>
      ),
    },
    {
      key: 'status',
      label: 'حالة الحجز',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'createdAt',
      label: 'تاريخ الطلب',
      render: (row) => (
        <span className="text-xs text-neutral-500 whitespace-nowrap">
          {row.createdAt}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'إجراءات',
      render: (row) => (
        <Link
          to={`/admin/bookings/${row.id}`}
          title="تفاصيل الحجز"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-primary-50 text-neutral hover:text-primary text-xs font-bold transition-colors whitespace-nowrap"
        >
          <Eye size={14} />
          <span>التفاصيل</span>
        </Link>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'الحجوزات' },
        ]}
        title="إدارة الحجوزات"
        description="متابعة طلبات الحجز والموافقة عليها أو رفضها (مراجعة المدفوعات تتم بشكل منفصل في قسم المدفوعات)."
      />

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="ابحث برقم الحجز، العميل، أو المساحة..."
        />

        <FilterDropdown
          label="حالة الحجز"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: 'all', label: 'كل الحالات' },
            { value: 'pending', label: 'قيد المراجعة' },
            { value: 'approved', label: 'مقبول' },
            { value: 'rejected', label: 'مرفوض' },
            { value: 'cancelled', label: 'ملغي' },
            { value: 'completed', label: 'مكتمل' },
          ]}
        />

        <input
          type="date"
          aria-label="تاريخ البدء من"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="h-10 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
        />

        <FilterDropdown
          label="الترتيب"
          value={sortBy}
          onChange={setSortBy}
          options={[
            { value: 'newest', label: 'الأحدث أولاً' },
            { value: 'total_desc', label: 'الأعلى قيمة' },
            { value: 'total_asc', label: 'الأقل قيمة' },
          ]}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
        <DataTable columns={columns} data={filteredBookings} />
      </div>

      <Pagination
        currentPage={1}
        totalPages={3}
        totalLabel={`عرض ${filteredBookings.length} من أصل ${BOOKINGS_DATA.length} حجوزات`}
      />
    </div>
  )
}
