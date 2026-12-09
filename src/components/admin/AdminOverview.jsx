import { Link } from 'react-router-dom'
import { CreditCard, Plus } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import OverviewKpiGrid from './overview/OverviewKpiGrid'
import OverviewChartsRow from './overview/OverviewChartsRow'
import OverviewQuickLinks from './overview/OverviewQuickLinks'
import OverviewRecentActivity from './overview/OverviewRecentActivity'

export default function AdminOverview() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[{ label: 'لوحة الإدارة' }, { label: 'نظرة عامة' }]}
        title="نظرة عامة على المنصة"
        description="ملخص شامل لحالة المساحات، الحجوزات، المدفوعات، ونشاط العملاء."
        actions={
          <>
            <Link
              to="/admin/spaces/create"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <Plus size={16} />
              <span>إضافة مساحة</span>
            </Link>
            <Link
              to="/admin/payments"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-neutral-200 hover:border-primary text-neutral text-xs sm:text-sm font-bold transition-colors"
            >
              <CreditCard size={16} className="text-primary" />
              <span>مراجعة المدفوعات</span>
            </Link>
          </>
        }
      />

      <OverviewKpiGrid />
      <OverviewChartsRow />
      <OverviewQuickLinks />
      <OverviewRecentActivity />
    </div>
  )
}
