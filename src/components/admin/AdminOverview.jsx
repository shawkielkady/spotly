import { Link } from 'react-router-dom'
import {
  Banknote,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  FolderPlus,
  MapPin,
  Plus,
  Sparkles,
  Store,
  Users,
} from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import StatCard from './ui/StatCard'
import StatusBadge from './ui/StatusBadge'
import { SPACES_DATA } from '../../data/admin/spacesData'
import { BOOKINGS_DATA } from '../../data/admin/bookingsData'
import { PAYMENTS_DATA } from '../../data/admin/paymentsData'
import { DASHBOARD_CHARTS } from '../../data/admin/settingsData'

const KPI_CARDS = [
  {
    label: 'إجمالي المساحات',
    value: '128',
    subtext: 'جميع المساحات المسجلة',
    iconBg: 'bg-primary-100 text-primary',
    Icon: Store,
  },
  {
    label: 'المساحات المنشورة',
    value: '96',
    subtext: '75% من الإجمالي',
    iconBg: 'bg-secondary-100 text-secondary-800',
    Icon: CheckCircle2,
  },
  {
    label: 'المساحات المميزة',
    value: '18',
    subtext: 'تظهر في الصفحة الرئيسية',
    iconBg: 'bg-tertiary-100 text-tertiary',
    Icon: Sparkles,
  },
  {
    label: 'إجمالي الحجوزات',
    value: '342',
    subtext: 'هذا العام',
    iconBg: 'bg-primary-50 text-primary',
    Icon: CalendarCheck,
  },
  {
    label: 'حجوزات بانتظار الموافقة',
    value: '14',
    subtext: 'تتطلب مراجعة الإدارة',
    iconBg: 'bg-amber-50 text-amber-700',
    Icon: Clock,
  },
  {
    label: 'إجمالي المستخدمين',
    value: '1,240',
    subtext: 'عملاء ومديرون',
    iconBg: 'bg-neutral-100 text-neutral',
    Icon: Users,
  },
  {
    label: 'إجمالي المدفوعات',
    value: '234,900 ج.م',
    subtext: 'عبر InstaPay',
    iconBg: 'bg-secondary-50 text-secondary-700',
    Icon: Banknote,
  },
  {
    label: 'مدفوعات بانتظار التحقق',
    value: '6',
    subtext: 'إيصالات قيد الفحص',
    iconBg: 'bg-amber-50 text-amber-700',
    Icon: CreditCard,
  },
]

export default function AdminOverview() {
  const maxBookings = Math.max(
    ...DASHBOARD_CHARTS.monthlyBookings.map((m) => m.bookings)
  )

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

      {/* 8 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI_CARDS.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      {/* Charts & Statistics Row */}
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
          {/* Spaces Statistics */}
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

          {/* Payment Statistics */}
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

      {/* Quick Action Shortcuts */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Link
          to="/admin/spaces/create"
          className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs hover:border-primary/40 flex items-center gap-3 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary flex items-center justify-center shrink-0">
            <Plus size={18} />
          </div>
          <span className="text-xs sm:text-sm font-extrabold text-neutral">
            إضافة مساحة جديدة
          </span>
        </Link>

        <Link
          to="/admin/bookings"
          className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs hover:border-primary/40 flex items-center gap-3 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <CalendarCheck size={18} />
          </div>
          <span className="text-xs sm:text-sm font-extrabold text-neutral">
            مراجعة الحجوزات
          </span>
        </Link>

        <Link
          to="/admin/categories"
          className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs hover:border-primary/40 flex items-center gap-3 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-secondary-50 text-secondary-700 flex items-center justify-center shrink-0">
            <FolderPlus size={18} />
          </div>
          <span className="text-xs sm:text-sm font-extrabold text-neutral">
            إدارة التصنيفات
          </span>
        </Link>

        <Link
          to="/admin/locations"
          className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs hover:border-primary/40 flex items-center gap-3 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-tertiary-50 text-tertiary flex items-center justify-center shrink-0">
            <MapPin size={18} />
          </div>
          <span className="text-xs sm:text-sm font-extrabold text-neutral">
            المدن والمناطق
          </span>
        </Link>
      </section>

      {/* Recent Bookings Table */}
      <section className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-neutral-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-neutral">
              أحدث الحجوزات
            </h2>
            <p className="text-xs font-medium text-neutral-500">
              آخر طلبات الحجز المسجلة على المنصة
            </p>
          </div>
          <Link
            to="/admin/bookings"
            className="text-xs font-bold text-primary hover:underline"
          >
            عرض جميع الحجوزات
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs sm:text-sm">
            <thead className="bg-neutral-50 text-neutral-500 font-bold border-b border-neutral-100">
              <tr>
                <th className="py-3 px-4">رقم الحجز</th>
                <th className="py-3 px-4">العميل</th>
                <th className="py-3 px-4">المساحة</th>
                <th className="py-3 px-4">المدة</th>
                <th className="py-3 px-4">الإجمالي</th>
                <th className="py-3 px-4">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {BOOKINGS_DATA.slice(0, 4).map((booking) => (
                <tr key={booking.id} className="hover:bg-neutral-50/70">
                  <td className="py-3 px-4 font-extrabold text-primary" dir="ltr">
                    <Link to={`/admin/bookings/${booking.id}`} className="hover:underline">
                      #{booking.code}
                    </Link>
                  </td>
                  <td className="py-3 px-4 font-bold text-neutral">
                    {booking.clientName}
                  </td>
                  <td className="py-3 px-4 font-medium text-neutral-600">
                    {booking.spaceTitle}
                  </td>
                  <td className="py-3 px-4 font-medium text-neutral-500">
                    {booking.days} أيام
                  </td>
                  <td className="py-3 px-4 font-extrabold text-neutral">
                    {booking.total.toLocaleString()} ج.م
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={booking.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Payment Activities & Recently Added Spaces */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Payment Activities */}
        <section className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-neutral">
              أحدث عمليات الدفع (InstaPay)
            </h2>
            <Link
              to="/admin/payments"
              className="text-xs font-bold text-primary hover:underline"
            >
              إدارة المدفوعات
            </Link>
          </div>

          <div className="space-y-3">
            {PAYMENTS_DATA.slice(0, 3).map((payment) => (
              <Link
                key={payment.id}
                to={`/admin/payments/${payment.id}`}
                className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-between gap-3 hover:border-primary/30 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-neutral">
                      {payment.clientName}
                    </span>
                    <span className="text-[11px] font-bold text-primary" dir="ltr">
                      #{payment.bookingCode}
                    </span>
                  </div>
                  <span className="block text-[11px] font-medium text-neutral-500 mt-0.5">
                    {payment.submittedAt} • {payment.senderIpa}
                  </span>
                </div>

                <div className="text-left shrink-0 space-y-1">
                  <span className="block text-xs font-extrabold text-neutral">
                    {payment.amount.toLocaleString()} ج.م
                  </span>
                  <StatusBadge status={payment.status} />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Recently Added Spaces */}
        <section className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-neutral">
              المساحات المضافة حديثاً
            </h2>
            <Link
              to="/admin/spaces"
              className="text-xs font-bold text-primary hover:underline"
            >
              عرض الكل
            </Link>
          </div>

          <div className="space-y-3">
            {SPACES_DATA.slice(0, 3).map((space) => (
              <Link
                key={space.id}
                to={`/admin/spaces/${space.id}`}
                className="p-3 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-between gap-3 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={space.coverImage}
                    alt={space.title}
                    className="w-12 h-12 rounded-xl object-cover shrink-0 bg-neutral-200"
                  />
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-extrabold text-neutral truncate">
                      {space.title}
                    </h3>
                    <span className="block text-[11px] font-medium text-neutral-500">
                      {space.cityName}، {space.districtName} • {space.pricePerDay} ج.م/يوم
                    </span>
                  </div>
                </div>

                <StatusBadge status={space.status} />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
