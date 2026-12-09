import { Link } from 'react-router-dom'
import { DASHBOARD_CHARTS } from '../../../data/admin/settingsData'

export default function OverviewChartsRow() {
  const maxBookings = Math.max(
    ...DASHBOARD_CHARTS.monthlyBookings.map((m) => m.bookings)
  )

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1.3fr_1fr] gap-6">
      {/* Bookings Chart */}
      <section className="bg-white rounded-2xl p-5 sm:p-6 border border-neutral-100 shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="text-base font-extrabold text-neutral">
              إحصائيات الحجوزات الشهرية
            </h2>
            <p className="text-xs font-medium text-neutral-500">
              توزيع الحجوزات خلال آخر 6 أشهر
            </p>
          </div>
          <span className="text-xs font-bold text-primary bg-primary-50 px-3 py-1 rounded-full">
            2024
          </span>
        </div>

        <div className="h-52 flex items-end justify-between gap-3 pt-4 border-b border-neutral-100 pb-2">
          {DASHBOARD_CHARTS.monthlyBookings.map((item) => {
            const heightPct = Math.round((item.bookings / maxBookings) * 100)
            return (
              <div
                key={item.month}
                className="flex-1 flex flex-col items-center gap-2 h-full justify-end group"
              >
                <span className="text-[11px] font-bold text-neutral-500 group-hover:text-primary transition-colors">
                  {item.bookings} حجز
                </span>
                <div className="w-full max-w-11 bg-neutral-100 rounded-t-xl h-36 flex items-end overflow-hidden">
                  <div
                    className="w-full bg-primary group-hover:bg-secondary transition-all rounded-t-xl"
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          {DASHBOARD_CHARTS.monthlyBookings.map((item) => (
            <span
              key={item.month}
              className="flex-1 text-center text-[11px] font-bold text-neutral-500"
            >
              {item.month}
            </span>
          ))}
        </div>
      </section>

      {/* Spaces & Payment Statistics */}
      <div className="space-y-6">
        <section className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-neutral">
              إحصائيات المساحات
            </h2>
            <Link
              to="/admin/spaces"
              className="text-xs font-bold text-primary hover:underline"
            >
              إدارة المساحات
            </Link>
          </div>

          <div className="space-y-3">
            {DASHBOARD_CHARTS.spacesStats.map((stat) => (
              <div key={stat.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-neutral-600">{stat.label}</span>
                  <span className="text-neutral">
                    {stat.count} ({stat.percentage}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-neutral-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${stat.barClass}`}
                    style={{ width: `${stat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-neutral">
              إحصائيات المدفوعات (InstaPay)
            </h2>
            <Link
              to="/admin/payments"
              className="text-xs font-bold text-primary hover:underline"
            >
              عرض الكل
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-1">
            <div className="p-3 rounded-xl bg-secondary-50 border border-secondary-100">
              <span className="block text-[11px] font-semibold text-secondary-800">
                تم التحقق
              </span>
              <span className="block text-sm font-extrabold text-secondary-800 mt-1">
                {DASHBOARD_CHARTS.paymentStats.verifiedAmount.toLocaleString()} ج.م
              </span>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-100">
              <span className="block text-[11px] font-semibold text-amber-800">
                قيد الفحص
              </span>
              <span className="block text-sm font-extrabold text-amber-800 mt-1">
                {DASHBOARD_CHARTS.paymentStats.pendingAmount.toLocaleString()} ج.م
              </span>
            </div>
            <div className="p-3 rounded-xl bg-red-50 border border-red-100">
              <span className="block text-[11px] font-semibold text-danger">
                مرفوضة
              </span>
              <span className="block text-sm font-extrabold text-danger mt-1">
                {DASHBOARD_CHARTS.paymentStats.rejectedCount} إيصالات
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

