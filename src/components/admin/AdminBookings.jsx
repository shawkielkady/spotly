import { useState } from 'react'
import AdminPageHeader from './ui/AdminPageHeader'
import Pagination from '../../shared components/ui/Pagination'
import BookingsFiltersBar from './bookings/BookingsFiltersBar'
import BookingsTable from './bookings/BookingsTable'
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

      <BookingsFiltersBar
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        dateFilter={dateFilter}
        onDateChange={setDateFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <BookingsTable bookings={filteredBookings} />

      <Pagination
        currentPage={1}
        totalPages={3}
        totalLabel={`عرض ${filteredBookings.length} من أصل ${BOOKINGS_DATA.length} حجوزات`}
      />
    </div>
  )
}
