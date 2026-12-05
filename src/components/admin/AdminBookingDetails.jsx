import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  CreditCard,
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
import { BOOKINGS_DATA } from '../../data/admin/bookingsData'

export default function AdminBookingDetails() {
  const { id } = useParams()
  const initialBooking =
    BOOKINGS_DATA.find((b) => String(b.id) === String(id)) || BOOKINGS_DATA[0]

  const [status, setStatus] = useState(initialBooking.status)
  const [rejectionReason, setRejectionReason] = useState(
    initialBooking.rejectionReason || ''
  )
  const [isRejectOpen, setIsRejectOpen] = useState(false)
  const [reasonDraft, setReasonDraft] = useState('')

  const handleRejectConfirm = () => {
    setStatus('rejected')
    setRejectionReason(reasonDraft || 'تم الرفض من قبل الإدارة.')
    setReasonDraft('')
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'الحجوزات', to: '/admin/bookings' },
          { label: `#${initialBooking.code}` },
        ]}
        title={`تفاصيل الحجز #${initialBooking.code}`}
        description={`تاريخ الطلب: ${initialBooking.createdAt}`}
        actions={
          <>
            <Link
              to="/admin/bookings"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary"
            >
              <ArrowRight size={16} />
              <span>رجوع</span>
            </Link>

            <button
              type="button"
              onClick={() => setStatus('approved')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-secondary hover:bg-secondary-600 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              <CheckCircle2 size={16} />
              <span>اعتماد الحجز</span>
            </button>

            <button
              type="button"
              onClick={() => setIsRejectOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-danger text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              <XCircle size={16} />
              <span>رفض الحجز</span>
            </button>

            <button
              type="button"
              onClick={() => setStatus('completed')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              <CheckCircle2 size={16} />
              <span>تحديد كمكتمل</span>
            </button>
          </>
        }
      />

      {/* Separate Workflow Notice */}
      <div className="rounded-2xl bg-primary-50/75 border border-primary/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-neutral-700">
          <AlertCircle size={18} className="text-primary shrink-0 mt-0.5" />
          <span>
            ملاحظة: اعتماد الحجز منفصل تماماً عن التحقق من الدفع. مراجعة إيصال InstaPay تتم من قسم المدفوعات.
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
          {/* Booking Status & Rejection Reason */}
          <DetailsSection
            title="حالة الحجز والفترة"
            actions={<StatusBadge status={status} />}
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-neutral-500 text-xs mb-1">
                  تاريخ البدء
                </span>
                <span className="font-extrabold text-neutral inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-primary" />
                  {initialBooking.startDate}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-neutral-500 text-xs mb-1">
                  تاريخ الانتهاء
                </span>
                <span className="font-extrabold text-neutral inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-primary" />
                  {initialBooking.endDate}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-neutral-500 text-xs mb-1">
                  عدد الأيام
                </span>
                <span className="font-extrabold text-neutral">
                  {initialBooking.days} أيام
                </span>
              </div>
            </div>

            {status === 'rejected' && rejectionReason && (
              <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200/70 text-xs sm:text-sm">
                <span className="block font-extrabold text-danger mb-1">
                  سبب الرفض:
                </span>
                <p className="font-medium text-neutral-700">{rejectionReason}</p>
              </div>
            )}
          </DetailsSection>

          {/* Space Info */}
          <DetailsSection title="بيانات المساحة المحجوزة">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-neutral">
                  {initialBooking.spaceTitle}
                </h3>
                <p className="text-xs font-medium text-neutral-500 inline-flex items-center gap-1 mt-1">
                  <MapPin size={14} className="text-primary" />
                  <span>{initialBooking.spaceCity}</span>
                </p>
              </div>
              <Link
                to={`/admin/spaces/${initialBooking.spaceId}`}
                className="text-xs font-bold text-primary hover:underline"
              >
                عرض صفحة المساحة
              </Link>
            </div>
          </DetailsSection>

          {/* Pricing Breakdown */}
          <DetailsSection title="تفصيل التكلفة">
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between text-neutral-600">
                <span>
                  السعر اليومي ({initialBooking.dailyPrice.toLocaleString()} ج.م ×{' '}
                  {initialBooking.days} أيام)
                </span>
                <span className="font-bold text-neutral">
                  {initialBooking.subtotal.toLocaleString()} ج.م
                </span>
              </div>
              <div className="flex items-center justify-between text-neutral-600">
                <span>رسوم الخدمة</span>
                <span className="font-bold text-neutral">
                  {initialBooking.serviceFee.toLocaleString()} ج.م
                </span>
              </div>
              <div className="flex items-center justify-between text-neutral-600">
                <span>ضريبة القيمة المضافة (14%)</span>
                <span className="font-bold text-neutral">
                  {initialBooking.vat.toLocaleString()} ج.م
                </span>
              </div>
              <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
                <span className="text-base font-extrabold text-neutral">
                  الإجمالي النهائي
                </span>
                <span className="text-xl font-extrabold text-primary">
                  {initialBooking.total.toLocaleString()} ج.م
                </span>
              </div>
            </div>
          </DetailsSection>
        </div>

        {/* Right Column: Client Info & Timeline */}
        <div className="space-y-6">
          <DetailsSection title="بيانات العميل">
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 font-bold text-neutral">
                <User size={16} className="text-primary" />
                <span>{initialBooking.clientName}</span>
              </div>
              <div className="flex items-center gap-2.5 font-medium text-neutral-600">
                <Mail size={16} className="text-neutral-400" />
                <span dir="ltr">{initialBooking.clientEmail}</span>
              </div>
              <div className="flex items-center gap-2.5 font-medium text-neutral-600">
                <Phone size={16} className="text-neutral-400" />
                <span dir="ltr">{initialBooking.clientPhone}</span>
              </div>
              <div className="pt-2">
                <Link
                  to={`/admin/users/${initialBooking.clientId}`}
                  className="text-xs font-bold text-primary hover:underline"
                >
                  عرض ملف العميل
                </Link>
              </div>
            </div>
          </DetailsSection>

          <DetailsSection title="سجل مراحل الحجز">
            <BookingTimeline items={initialBooking.timeline} />
          </DetailsSection>
        </div>
      </div>

      <ConfirmDialog
        isOpen={isRejectOpen}
        title="رفض طلب الحجز"
        description={`سيتم رفض الحجز #${initialBooking.code}. يرجى توضيح سبب الرفض ليظهر في السجل.`}
        confirmLabel="تأكيد الرفض"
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

