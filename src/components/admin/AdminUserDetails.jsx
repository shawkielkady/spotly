import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Calendar, Mail, Phone, Power } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DetailsSection from './ui/DetailsSection'
import StatusBadge from './ui/StatusBadge'
import RatingDisplay from './ui/RatingDisplay'
import { USERS_DATA } from '../../data/admin/usersData'
import { BOOKINGS_DATA } from '../../data/admin/bookingsData'
import { REVIEWS_DATA } from '../../data/admin/reviewsData'

export default function AdminUserDetails() {
  const { id } = useParams()
  const initialUser =
    USERS_DATA.find((u) => String(u.id) === String(id)) || USERS_DATA[0]
  const [status, setStatus] = useState(initialUser.status)

  const userBookings = BOOKINGS_DATA.filter((b) => b.clientId === initialUser.id)
  const userReviews = REVIEWS_DATA.filter((r) => r.clientId === initialUser.id)

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المستخدمون', to: '/admin/users' },
          { label: initialUser.fullName },
        ]}
        title={initialUser.fullName}
        description={`تاريخ التسجيل: ${initialUser.registeredAt}`}
        actions={
          <>
            <Link
              to="/admin/users"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary"
            >
              <ArrowRight size={16} />
              <span>رجوع</span>
            </Link>
            <button
              type="button"
              onClick={() =>
                setStatus((prev) => (prev === 'active' ? 'inactive' : 'active'))
              }
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                status === 'active'
                  ? 'bg-red-50 hover:bg-red-100 text-danger'
                  : 'bg-secondary hover:bg-secondary-600 text-white'
              }`}
            >
              <Power size={16} />
              <span>{status === 'active' ? 'تعطيل الحساب' : 'تفعيل الحساب'}</span>
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-6 items-start">
        {/* Left: Personal Info & Summary */}
        <div className="space-y-6">
          <DetailsSection
            title="المعلومات الشخصية"
            actions={<StatusBadge status={status} />}
          >
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-14 h-14 rounded-full bg-primary-100 text-primary text-base font-extrabold flex items-center justify-center shrink-0">
                {initialUser.initials}
              </div>
              <div>
                <h3 className="text-base font-extrabold text-neutral">
                  {initialUser.fullName}
                </h3>
                <div className="mt-1">
                  <StatusBadge status={initialUser.role} />
                </div>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm pt-4 border-t border-neutral-100">
              <div className="flex items-center gap-2.5 text-neutral-600 font-medium">
                <Mail size={16} className="text-neutral-400 shrink-0" />
                <span dir="ltr">{initialUser.email}</span>
              </div>
              <div className="flex items-center gap-2.5 text-neutral-600 font-medium">
                <Phone size={16} className="text-neutral-400 shrink-0" />
                <span dir="ltr">{initialUser.phone}</span>
              </div>
              <div className="flex items-center gap-2.5 text-neutral-600 font-medium">
                <Calendar size={16} className="text-neutral-400 shrink-0" />
                <span>تاريخ التسجيل: {initialUser.registeredAt}</span>
              </div>
            </div>
          </DetailsSection>

          <DetailsSection title="ملخص نشاط الحساب">
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-lg font-extrabold text-primary">
                  {initialUser.bookingsCount}
                </span>
                <span className="text-[11px] font-semibold text-neutral-500">
                  الحجوزات
                </span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-lg font-extrabold text-neutral">
                  {initialUser.reviewsCount}
                </span>
                <span className="text-[11px] font-semibold text-neutral-500">
                  التقييمات
                </span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-sm font-extrabold text-secondary-700 mt-1">
                  {initialUser.totalSpent.toLocaleString()} ج.م
                </span>
                <span className="text-[11px] font-semibold text-neutral-500">
                  الإنفاق
                </span>
              </div>
            </div>
          </DetailsSection>
        </div>

        {/* Right: Bookings History & Reviews History */}
        <div className="space-y-6">
          <DetailsSection title="سجل الحجوزات">
            {userBookings.length === 0 ? (
              <p className="text-xs sm:text-sm font-medium text-neutral-500">
                لا توجد حجوزات مسجلة لهذا الحساب.
              </p>
            ) : (
              <div className="space-y-3">
                {userBookings.map((booking) => (
                  <Link
                    key={booking.id}
                    to={`/admin/bookings/${booking.id}`}
                    className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-between gap-3 hover:border-primary/30 transition-colors"
                  >
                    <div>
                      <span className="text-xs font-extrabold text-primary" dir="ltr">
                        #{booking.code}
                      </span>
                      <h4 className="text-sm font-bold text-neutral mt-0.5">
                        {booking.spaceTitle}
                      </h4>
                      <span className="text-[11px] text-neutral-500">
                        {booking.startDate} → {booking.endDate} ({booking.days} أيام)
                      </span>
                    </div>
                    <div className="text-left space-y-1 shrink-0">
                      <span className="block text-xs font-extrabold text-neutral">
                        {booking.total.toLocaleString()} ج.م
                      </span>
                      <StatusBadge status={booking.status} />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </DetailsSection>

          <DetailsSection title="سجل التقييمات">
            {userReviews.length === 0 ? (
              <p className="text-xs sm:text-sm font-medium text-neutral-500">
                لم يقم هذا المستخدم بإضافة تقييمات بعد.
              </p>
            ) : (
              <div className="space-y-3">
                {userReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-neutral">
                        {rev.spaceTitle}
                      </span>
                      <RatingDisplay rating={rev.rating} />
                    </div>
                    <p className="text-xs font-medium text-neutral-600 leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </DetailsSection>
        </div>
      </div>
    </div>
  )
}

