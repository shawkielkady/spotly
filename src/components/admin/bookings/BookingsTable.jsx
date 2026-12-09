import { Link } from 'react-router-dom'
import { Eye } from 'lucide-react'
import DataTable from '../ui/DataTable'
import StatusBadge from '../ui/StatusBadge'

export default function BookingsTable({ bookings }) {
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
    <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
      <DataTable columns={columns} data={bookings} />
    </div>
  )
}

