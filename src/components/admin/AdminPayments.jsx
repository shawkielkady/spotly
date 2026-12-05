import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Smartphone } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DataTable from './ui/DataTable'
import SearchInput from './ui/SearchInput'
import StatusBadge from './ui/StatusBadge'
import Pagination from '../../shared components/ui/Pagination'
import { PAYMENTS_DATA } from '../../data/admin/paymentsData'

const STATUS_FILTERS = [
  { value: 'all', label: 'الكل' },
  { value: 'pending_verification', label: 'بانتظار التحقق' },
  { value: 'verified', label: 'تم التحقق' },
  { value: 'rejected', label: 'مرفوض' },
]

export default function AdminPayments() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredPayments = PAYMENTS_DATA.filter((p) => {
    if (
      search &&
      !p.id.toLowerCase().includes(search.toLowerCase()) &&
      !p.bookingCode.toLowerCase().includes(search.toLowerCase()) &&
      !p.clientName.includes(search)
    ) {
      return false
    }
    if (statusFilter !== 'all' && p.status !== statusFilter) return false
    return true
  })

  const columns = [
    {
      key: 'id',
      label: 'رقم الدفع',
      render: (row) => (
        <Link
          to={`/admin/payments/${row.id}`}
          className="font-extrabold text-primary hover:underline whitespace-nowrap"
          dir="ltr"
        >
          {row.id}
        </Link>
      ),
    },
    {
      key: 'bookingCode',
      label: 'رقم الحجز',
      render: (row) => (
        <Link
          to={`/admin/bookings/${row.bookingId}`}
          className="font-bold text-neutral hover:text-primary whitespace-nowrap"
          dir="ltr"
        >
          #{row.bookingCode}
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
      key: 'amount',
      label: 'المبلغ',
      render: (row) => (
        <span className="font-extrabold text-neutral whitespace-nowrap">
          {row.amount.toLocaleString()} {row.currency}
        </span>
      ),
    },
    {
      key: 'method',
      label: 'وسيلة الدفع',
      render: (row) => (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary-50 text-primary text-xs font-bold whitespace-nowrap">
          <Smartphone size={13} />
          {row.method}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'حالة التحقق',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'submittedAt',
      label: 'تاريخ الإرسال',
      render: (row) => (
        <span className="text-xs font-medium text-neutral-500 whitespace-nowrap">
          {row.submittedAt}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'إجراءات',
      render: (row) => (
        <Link
          to={`/admin/payments/${row.id}`}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-primary-50 text-neutral hover:text-primary text-xs font-bold transition-colors whitespace-nowrap"
        >
          <Eye size={14} />
          <span>مراجعة الإيصال</span>
        </Link>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المدفوعات' },
        ]}
        title="إدارة المدفوعات (InstaPay)"
        description="مراجعة إيصالات التحويل عبر إنستاباي والتحقق منها أو رفضها بشكل مستقل عن اعتماد الحجز."
      />

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setStatusFilter(f.value)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                statusFilter === f.value
                  ? 'bg-primary text-white shadow-xs'
                  : 'bg-neutral-50 text-neutral-600 hover:bg-primary-50 hover:text-primary'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="ابحث برقم الدفع، الحجز، أو العميل..."
          className="w-full md:w-72"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
        <DataTable columns={columns} data={filteredPayments} />
      </div>

      <Pagination
        currentPage={1}
        totalPages={2}
        totalLabel={`عرض ${filteredPayments.length} من أصل ${PAYMENTS_DATA.length} عمليات دفع`}
      />
    </div>
  )
}

