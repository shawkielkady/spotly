import { Link } from 'react-router-dom'
import StatusBadge from '../ui/StatusBadge'
import { BOOKINGS_DATA } from '../../../data/admin/bookingsData'
import { PAYMENTS_DATA } from '../../../data/admin/paymentsData'
import { SPACES_DATA } from '../../../data/admin/spacesData'

export default function OverviewRecentActivity() {
  return (
    <>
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
                    <Link
                      to={`/admin/bookings/${booking.id}`}
                      className="hover:underline"
                    >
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
                      {space.cityName}، {space.districtName} • {space.pricePerDay}{' '}
                      ج.م/يوم
                    </span>
                  </div>
                </div>

                <StatusBadge status={space.status} />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

