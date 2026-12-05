import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Power } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DataTable from './ui/DataTable'
import SearchInput from './ui/SearchInput'
import FilterDropdown from './ui/FilterDropdown'
import StatusBadge from './ui/StatusBadge'
import Pagination from '../../shared components/ui/Pagination'
import { USERS_DATA } from '../../data/admin/usersData'

export default function AdminUsers() {
  const [users, setUsers] = useState(USERS_DATA)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

  const filteredUsers = users
    .filter((u) => {
      if (
        search &&
        !u.fullName.includes(search) &&
        !u.email.toLowerCase().includes(search.toLowerCase()) &&
        !u.phone.includes(search)
      ) {
        return false
      }
      if (roleFilter !== 'all' && u.role !== roleFilter) return false
      if (statusFilter !== 'all' && u.status !== statusFilter) return false
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'bookings') return b.bookingsCount - a.bookingsCount
      if (sortBy === 'name') return a.fullName.localeCompare(b.fullName, 'ar')
      return b.registeredAt.localeCompare(a.registeredAt)
    })

  const toggleUserStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' }
          : u
      )
    )
  }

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
        <span className="font-semibold text-neutral-600 whitespace-nowrap" dir="ltr">
          {row.phone}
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
      render: (row) => (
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
            onClick={() => toggleUserStatus(row.id)}
            title={row.status === 'active' ? 'تعطيل الحساب' : 'تفعيل الحساب'}
            className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
              row.status === 'active'
                ? 'bg-neutral-100 text-neutral-600 hover:bg-red-50 hover:text-danger'
                : 'bg-secondary-50 text-secondary-700 hover:bg-secondary-100'
            }`}
          >
            <Power size={14} />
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
          { label: 'المستخدمون' },
        ]}
        title="إدارة المستخدمين"
        description="عرض حسابات العملاء ومديري المنصة والتحكم في حالة تفعيل الحسابات."
      />

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="ابحث بالاسم، البريد، أو الهاتف..."
        />

        <FilterDropdown
          label="الدور"
          value={roleFilter}
          onChange={setRoleFilter}
          options={[
            { value: 'all', label: 'كل الأدوار' },
            { value: 'client', label: 'عميل (Client)' },
            { value: 'admin', label: 'مدير (Admin)' },
          ]}
        />

        <FilterDropdown
          label="الحالة"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: 'all', label: 'كل الحالات' },
            { value: 'active', label: 'نشط' },
            { value: 'inactive', label: 'غير نشط' },
          ]}
        />

        <FilterDropdown
          label="الترتيب"
          value={sortBy}
          onChange={setSortBy}
          options={[
            { value: 'newest', label: 'الأحدث تسجيلاً' },
            { value: 'bookings', label: 'الأكثر حجوزات' },
            { value: 'name', label: 'الاسم (أ - ي)' },
          ]}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
        <DataTable columns={columns} data={filteredUsers} />
      </div>

      <Pagination
        currentPage={1}
        totalPages={2}
        totalLabel={`عرض ${filteredUsers.length} من أصل ${users.length} مستخدمين`}
      />
    </div>
  )
}
