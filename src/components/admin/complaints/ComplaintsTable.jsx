import { Link } from 'react-router-dom'
import { Building2, Eye, MessageSquare } from 'lucide-react'
import DataTable from '../ui/DataTable'
import StatusBadge from '../ui/StatusBadge'

export default function ComplaintsTable({ complaints = [] }) {
  const columns = [
    {
      key: 'code',
      label: 'رقم الشكوى',
      render: (row) => (
        <Link
          to={`/admin/complaints/${row.id}`}
          className="font-extrabold text-primary hover:underline whitespace-nowrap"
          dir="ltr"
        >
          #{row.code}
        </Link>
      ),
    },
    {
      key: 'title',
      label: 'عنوان الشكوى والنوع',
      render: (row) => {
        const isBooking = Boolean(row.booking)
        return (
          <div className="max-w-xs space-y-1">
            <Link
              to={`/admin/complaints/${row.id}`}
              className="font-extrabold text-neutral hover:text-primary transition-colors block truncate"
              title={row.title}
            >
              {row.title}
            </Link>
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                isBooking
                  ? 'bg-primary-50 text-primary'
                  : 'bg-neutral-100 text-neutral-600'
              }`}
            >
              {isBooking ? (
                <Building2 size={11} />
              ) : (
                <MessageSquare size={11} />
              )}
              <span>{isBooking ? 'مساحة مستأجرة' : 'شكوى عامة'}</span>
            </span>
          </div>
        )
      },
    },
    {
      key: 'clientName',
      label: 'العميل',
      render: (row) => (
        <div>
          <span className="font-bold text-neutral block">{row.clientName}</span>
          <span
            className="text-[11px] font-medium text-neutral-500 whitespace-nowrap"
            dir="ltr"
          >
            {row.phone}
          </span>
        </div>
      ),
    },
    {
      key: 'booking',
      label: 'الحجز / المساحة',
      render: (row) =>
        row.booking ? (
          <div className="max-w-48">
            <span className="font-bold text-neutral block truncate">
              {row.booking.spaceTitle}
            </span>
            <span className="text-[11px] font-bold text-primary" dir="ltr">
              #{row.booking.code}
            </span>
          </div>
        ) : (
          <span className="text-xs font-medium text-neutral-400">
            غير مرتبطة بحجز
          </span>
        ),
    },
    {
      key: 'status',
      label: 'الحالة',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'createdAt',
      label: 'تاريخ الإرسال',
      render: (row) => (
        <span
          className="text-xs font-medium text-neutral-500 whitespace-nowrap"
          dir="ltr"
        >
          {row.createdAt}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'إجراءات',
      render: (row) => (
        <Link
          to={`/admin/complaints/${row.id}`}
          title="عرض ومعالجة الشكوى"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-100 text-neutral text-xs font-bold hover:bg-primary-50 hover:text-primary transition-colors whitespace-nowrap"
        >
          <Eye size={14} />
          <span>عرض</span>
        </Link>
      ),
    },
  ]

  return (
    <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
      <DataTable
        columns={columns}
        data={complaints}
        emptyTitle="لا توجد شكاوى مطابقة"
        emptyDescription="جرّب تعديل كلمات البحث أو الفلاتر لعرض الشكاوى المسجلة."
      />
    </div>
  )
}

