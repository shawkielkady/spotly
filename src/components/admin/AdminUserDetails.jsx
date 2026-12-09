import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Power } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import UserProfileCard from './users/UserProfileCard'
import UserHistorySections from './users/UserHistorySections'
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
        <UserProfileCard user={initialUser} status={status} />
        <UserHistorySections bookings={userBookings} reviews={userReviews} />
      </div>
    </div>
  )
}
