import { useState } from 'react'
import AdminPageHeader from './ui/AdminPageHeader'
import Pagination from '../../shared components/ui/Pagination'
import UsersFiltersBar from './users/UsersFiltersBar'
import UsersTable from './users/UsersTable'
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

      <UsersFiltersBar
        search={search}
        onSearchChange={setSearch}
        roleFilter={roleFilter}
        onRoleChange={setRoleFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <UsersTable users={filteredUsers} onToggleStatus={toggleUserStatus} />

      <Pagination
        currentPage={1}
        totalPages={2}
        totalLabel={`عرض ${filteredUsers.length} من أصل ${users.length} مستخدمين`}
      />
    </div>
  )
}
