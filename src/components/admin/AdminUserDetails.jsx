import { Link, useParams } from 'react-router-dom'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Power } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import UserProfileCard from './users/UserProfileCard'
import UserHistorySections from './users/UserHistorySections'
import { useAdminUserDetails } from './users/useAdminUserDetails'

export default function AdminUserDetails() {
  const { id } = useParams()
  const {
    user,
    loading,
    submitting,
    error,
    actionMessage,
    handleToggleStatus,
  } = useAdminUserDetails(id)

  if (loading && !user) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
        <Loader2 size={28} className="animate-spin text-primary" />
        <span className="text-sm font-bold">جاري تحميل بيانات المستخدم...</span>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-red-50 border border-red-200 p-5 flex items-center gap-2.5 text-sm font-bold text-danger">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error || 'تعذر العثور على بيانات المستخدم.'}</span>
        </div>
        <Link
          to="/admin/users"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary"
        >
          <ArrowRight size={16} />
          <span>العودة للمستخدمين</span>
        </Link>
      </div>
    )
  }

  const isAdminActive = user.role === 'admin' && user.isActive

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المستخدمون', to: '/admin/users' },
          { label: user.fullName },
        ]}
        title={user.fullName}
        description={`تاريخ التسجيل: ${user.registeredAt}`}
        actions={
          <>
            <Link
              to="/admin/users"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary"
            >
              <ArrowRight size={16} />
              <span>رجوع</span>
            </Link>

            {!isAdminActive && (
              <button
                type="button"
                onClick={handleToggleStatus}
                disabled={submitting}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors disabled:opacity-60 ${
                  user.isActive
                    ? 'bg-red-50 hover:bg-red-100 text-danger'
                    : 'bg-secondary hover:bg-secondary-600 text-white'
                }`}
              >
                {submitting ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Power size={16} />
                )}
                <span>{user.isActive ? 'تعطيل الحساب' : 'تفعيل الحساب'}</span>
              </button>
            )}
          </>
        }
      />

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-danger">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {actionMessage && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-emerald-700">
          <CheckCircle2 size={18} className="shrink-0" />
          <span>{actionMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-6 items-start">
        <UserProfileCard user={user} status={user.status} />
        <UserHistorySections
          bookings={user.bookings}
          reviews={user.reviews}
        />
      </div>
    </div>
  )
}
