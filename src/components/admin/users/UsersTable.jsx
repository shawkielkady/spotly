import { Link } from 'react-router-dom'
import { Eye, Loader2, Power } from 'lucide-react'
import DataTable from '../ui/DataTable'
import StatusBadge from '../ui/StatusBadge'

export default function UsersTable({
  users,
  onToggleStatus,
  togglingId = null,
}) {
  const columns = [
    {
      key: 'fullName',
      label: 'المستخدم',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary-100 text-primary text-xs font-extrabold flex items-center justify-center shrink-0">
            {row.initials}
          </div>
          <div>
            <Link
              to={`/admin/users/${row.id}`}
              className="font-extrabold text-neutral hover:text-primary transition-colors block"
            >
              {row.fullName}
            </Link>
            <span className="text-[11px] font-medium text-neutral-500" dir="ltr">
              {row.email}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'phone',
      label: 'رقم الهاتف',
      render: (row) => (
        <span
          className="font-semibold text-neutral-600 whitespace-nowrap"
          dir="ltr"
        >
          {row.phone || '—'}
        </span>
      ),
    },
    {
      key: 'role',
      label: 'الدور',
      render: (row) => <StatusBadge status={row.role} />,
    },
    {
      key: 'status',
      label: 'حالة الحساب',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'registeredAt',
      label: 'تاريخ التسجيل',
      render: (row) => (
        <span className="text-xs font-medium text-neutral-500 whitespace-nowrap">
          {row.registeredAt}
        </span>
      ),
    },
    {
      key: 'bookingsCount',
      label: 'عدد الحجوزات',
      render: (row) => (
        <span className="font-extrabold text-neutral whitespace-nowrap">
          {row.bookingsCount} حجوزات
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'إجراءات',
      render: (row) => {
        const isToggling = togglingId === row.id
        const isAdminActive = row.role === 'admin' && row.isActive
        return (
          <div className="flex items-center gap-1.5">
            <Link
              to={`/admin/users/${row.id}`}
              title="تفاصيل المستخدم"
              className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral flex items-center justify-center hover:bg-neutral-200 transition-colors"
            >
              <Eye size={14} />
            </Link>
            <button
              type="button"
              onClick={() => onToggleStatus?.(row)}
              disabled={isToggling || isAdminActive}
              title={
                isAdminActive
                  ? 'لا يمكن تعطيل حساب مدير'
                  : row.isActive
                    ? 'تعطيل الحساب'
                    : 'تفعيل الحساب'
              }
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                isAdminActive
                  ? 'bg-neutral-100 text-neutral-300 cursor-not-allowed'
                  : row.isActive
                    ? 'bg-neutral-100 text-neutral-600 hover:bg-red-50 hover:text-danger cursor-pointer'
                    : 'bg-secondary-50 text-secondary-700 hover:bg-secondary-100 cursor-pointer'
              }`}
            >
              {isToggling ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Power size={14} />
              )}
            </button>
          </div>
        )
      },
    },
  ]

  return (
    <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
      <DataTable
        columns={columns}
        data={users}
        emptyTitle="لا يوجد مستخدمون مطابقون"
        emptyDescription="جرّب تغيير كلمات البحث أو الفلاتر لعرض المزيد من الحسابات."
      />
    </div>
  )
}
