import { useState } from 'react'
import AdminPageHeader from './ui/AdminPageHeader'
import Pagination from '../../shared components/ui/Pagination'
import PaymentsFiltersBar from './payments/PaymentsFiltersBar'
import PaymentsTable from './payments/PaymentsTable'
import { PAYMENTS_DATA } from '../../data/admin/paymentsData'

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

      <PaymentsFiltersBar
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        search={search}
        onSearchChange={setSearch}
      />

      <PaymentsTable payments={filteredPayments} />

      <Pagination
        currentPage={1}
        totalPages={2}
        totalLabel={`عرض ${filteredPayments.length} من أصل ${PAYMENTS_DATA.length} عمليات دفع`}
      />
    </div>
  )
}
