import { Link } from 'react-router-dom'
import { Eye, Smartphone } from 'lucide-react'
import DataTable from '../ui/DataTable'
import StatusBadge from '../ui/StatusBadge'

export default function PaymentsTable({ payments }) {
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
    <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
      <DataTable columns={columns} data={payments} />
    </div>
  )
}

