import { Link, useParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  CreditCard,
  Loader2,
  Mail,
  MapPin,
  Phone,
  User,
  XCircle,
} from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DetailsSection from './ui/DetailsSection'
import StatusBadge from './ui/StatusBadge'
import BookingTimeline from './ui/BookingTimeline'
import ConfirmDialog from './ui/ConfirmDialog'
import BookingPricingCard from './bookings/BookingPricingCard'
import { useAdminBookingDetails } from './bookings/useAdminBookingDetails'

export default function AdminBookingDetails() {
  const { id } = useParams()
  const {
    booking,
    loading,
    submitting,
    error,
    actionMessage,
    isRejectOpen,
    setIsRejectOpen,
    reasonDraft,
    setReasonDraft,
    handleApprove,
    handleRejectConfirm,
    handleComplete,
  } = useAdminBookingDetails(id)

  if (loading && !booking) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
        <Loader2 size={28} className="animate-spin text-primary" />
        <span className="text-sm font-bold">جاري تحميل تفاصيل الحجز...</span>
      </div>
    )
  }

  if (!booking) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-red-50 border border-red-200 p-5 flex items-center gap-2.5 text-sm font-bold text-danger">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error || 'تعذر العثور على بيانات الحجز.'}</span>
        </div>
        <Link
          to="/admin/bookings"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary"
        >
          <ArrowRight size={16} />
          <span>العودة للحجوزات</span>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'الحجوزات', to: '/admin/bookings' },
          { label: `#${booking.code}` },
        ]}
        title={`تفاصيل الحجز #${booking.code}`}
        description={`تاريخ الطلب: ${booking.createdAt || '—'}`}
        actions={
          <>
            <Link
              to="/admin/bookings"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary"
            >
              <ArrowRight size={16} />
              <span>رجوع</span>
            </Link>

            {booking.status === 'pending' && (
              <>
                <button
                  type="button"
                  onClick={handleApprove}
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-secondary hover:bg-secondary-600 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors disabled:opacity-60"
                >
                  <CheckCircle2 size={16} />
                  <span>اعتماد الحجز</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsRejectOpen(true)}
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-danger text-xs sm:text-sm font-bold cursor-pointer transition-colors disabled:opacity-60"
                >
                  <XCircle size={16} />
                  <span>رفض الحجز</span>
                </button>
              </>
            )}

            {booking.status === 'approved' && (
              <button
                type="button"
                onClick={handleComplete}
                disabled={submitting}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors disabled:opacity-60"
              >
                <CheckCircle2 size={16} />
                <span>تحديد كمكتمل</span>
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

      <div className="rounded-2xl bg-primary-50/75 border border-primary/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-neutral-700">
          <AlertCircle size={18} className="text-primary shrink-0 mt-0.5" />
          <span>
            ملاحظة: اعتماد الحجز منفصل تماماً عن التحقق من الدفع. مراجعة إيصال
            InstaPay تتم من قسم المدفوعات.
          </span>
        </div>
        <Link
          to="/admin/payments"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-primary hover:underline shrink-0"
        >
          <CreditCard size={15} />
          <span>الانتقال لقسم المدفوعات</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-6 items-start">
        <div className="space-y-6">
          <DetailsSection
            title="حالة الحجز والفترة"
            actions={<StatusBadge status={booking.status} />}
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-neutral-500 text-xs mb-1">
                  تاريخ البدء
                </span>
                <span className="font-extrabold text-neutral inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-primary" />
                  {booking.startDate || '—'}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-neutral-500 text-xs mb-1">
                  تاريخ الانتهاء
                </span>
                <span className="font-extrabold text-neutral inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-primary" />
                  {booking.endDate || '—'}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-neutral-500 text-xs mb-1">
                  عدد الأيام
                </span>
                <span className="font-extrabold text-neutral">
                  {booking.days} أيام
                </span>
              </div>
            </div>

            {booking.status === 'rejected' && booking.rejectionReason && (
              <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200/70 text-xs sm:text-sm">
                <span className="block font-extrabold text-danger mb-1">
                  سبب الرفض:
                </span>
                <p className="font-medium text-neutral-700">
                  {booking.rejectionReason}
                </p>
              </div>
            )}
          </DetailsSection>

          <DetailsSection title="بيانات المساحة المحجوزة">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-neutral">
                  {booking.spaceTitle}
                </h3>
                {booking.spaceCity && (
                  <p className="text-xs font-medium text-neutral-500 inline-flex items-center gap-1 mt-1">
                    <MapPin size={14} className="text-primary" />
                    <span>{booking.spaceCity}</span>
                  </p>
                )}
              </div>
              {booking.spaceId && (
                <Link
                  to={`/admin/spaces/${booking.spaceId}`}
                  className="text-xs font-bold text-primary hover:underline"
                >
                  عرض صفحة المساحة
                </Link>
              )}
            </div>
          </DetailsSection>

          <BookingPricingCard booking={booking} />
        </div>

        <div className="space-y-6">
          <DetailsSection title="بيانات العميل">
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 font-bold text-neutral">
                <User size={16} className="text-primary" />
                <span>{booking.clientName}</span>
              </div>
              {booking.clientEmail && (
                <div className="flex items-center gap-2.5 font-medium text-neutral-600">
                  <Mail size={16} className="text-neutral-400" />
                  <span dir="ltr">{booking.clientEmail}</span>
                </div>
              )}
              {booking.clientPhone && (
                <div className="flex items-center gap-2.5 font-medium text-neutral-600">
                  <Phone size={16} className="text-neutral-400" />
                  <span dir="ltr">{booking.clientPhone}</span>
                </div>
              )}
              {booking.clientId && (
                <div className="pt-2">
                  <Link
                    to={`/admin/users/${booking.clientId}`}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    عرض ملف العميل
                  </Link>
                </div>
              )}
            </div>
          </DetailsSection>

          <DetailsSection title="سجل مراحل الحجز">
            <BookingTimeline items={booking.timeline} />
          </DetailsSection>
        </div>
      </div>

      <ConfirmDialog
        isOpen={isRejectOpen}
        title="رفض طلب الحجز"
        description={`سيتم رفض الحجز #${booking.code}. يرجى توضيح سبب الرفض ليظهر في السجل.`}
        confirmLabel={submitting ? 'جاري التنفيذ...' : 'تأكيد الرفض'}
        requireReason
        reason={reasonDraft}
        onReasonChange={setReasonDraft}
        reasonPlaceholder="اكتب سبب رفض الحجز..."
        onConfirm={handleRejectConfirm}
        onClose={() => setIsRejectOpen(false)}
      />
    </div>
  )
}
