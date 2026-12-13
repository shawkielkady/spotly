import { Link, useParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  User,
  XCircle,
} from 'lucide-react'
import productImg from '../../assets/product.png'
import AdminPageHeader from './ui/AdminPageHeader'
import DetailsSection from './ui/DetailsSection'
import StatusBadge from './ui/StatusBadge'
import BookingTimeline from './ui/BookingTimeline'
import PaymentReceiptPreview from './ui/PaymentReceiptPreview'
import ConfirmDialog from './ui/ConfirmDialog'
import PaymentTransferInfo from './payments/PaymentTransferInfo'
import { useAdminPaymentDetails } from './payments/useAdminPaymentDetails'

export default function AdminPaymentDetails() {
  const { id } = useParams()
  const {
    payment,
    loading,
    submitting,
    error,
    actionMessage,
    isRejectOpen,
    setIsRejectOpen,
    reasonDraft,
    setReasonDraft,
    handleVerify,
    handleRejectConfirm,
  } = useAdminPaymentDetails(id)

  if (loading && !payment) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
        <Loader2 size={28} className="animate-spin text-primary" />
        <span className="text-sm font-bold">جاري تحميل تفاصيل الدفع...</span>
      </div>
    )
  }

  if (!payment) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-red-50 border border-red-200 p-5 flex items-center gap-2.5 text-sm font-bold text-danger">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error || 'تعذر العثور على بيانات عملية الدفع.'}</span>
        </div>
        <Link
          to="/admin/payments"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary"
        >
          <ArrowRight size={16} />
          <span>العودة للمدفوعات</span>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المدفوعات', to: '/admin/payments' },
          { label: `#${payment.bookingCode}` },
        ]}
        title={`تفاصيل الدفع #${payment.bookingCode}`}
        description={`تاريخ الإرسال: ${payment.submittedAt}`}
        actions={
          <>
            <Link
              to="/admin/payments"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary"
            >
              <ArrowRight size={16} />
              <span>رجوع</span>
            </Link>

            {payment.status === 'pending_verification' && (
              <>
                <button
                  type="button"
                  onClick={handleVerify}
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-secondary hover:bg-secondary-600 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors disabled:opacity-60"
                >
                  <CheckCircle2 size={16} />
                  <span>تأكيد الدفع</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsRejectOpen(true)}
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-danger text-xs sm:text-sm font-bold cursor-pointer transition-colors disabled:opacity-60"
                >
                  <XCircle size={16} />
                  <span>رفض الإيصال</span>
                </button>
              </>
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

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 items-start">
        <div className="space-y-6">
          <DetailsSection
            title="معاينة إيصال التحويل"
            subtitle="اضغط على زر التكبير لعرض الإيصال بالحجم الكامل"
            actions={<StatusBadge status={payment.status} />}
          >
            <PaymentReceiptPreview
              image={payment.receiptImage || productImg}
              alt={`إيصال الدفع #${payment.bookingCode}`}
            />

            {payment.status === 'rejected' && payment.rejectionReason && (
              <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200/70 text-xs sm:text-sm">
                <span className="block font-extrabold text-danger mb-1">
                  سبب رفض الإيصال:
                </span>
                <p className="font-medium text-neutral-700">
                  {payment.rejectionReason}
                </p>
              </div>
            )}
          </DetailsSection>

          <PaymentTransferInfo payment={payment} />
        </div>

        <div className="space-y-6">
          <DetailsSection title="الحجز المرتبط">
            <div className="flex items-center justify-between">
              <div>
                <span className="block text-xs text-neutral-500">رقم الحجز</span>
                <span className="text-base font-extrabold text-primary" dir="ltr">
                  #{payment.bookingCode}
                </span>
              </div>
              {payment.bookingId && (
                <Link
                  to={`/admin/bookings/${payment.bookingId}`}
                  className="px-3.5 py-2 rounded-xl bg-primary-50 text-primary text-xs font-bold hover:bg-primary-100 transition-colors"
                >
                  عرض تفاصيل الحجز
                </Link>
              )}
            </div>
          </DetailsSection>

          <DetailsSection title="بيانات العميل">
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 font-bold text-neutral">
                <User size={16} className="text-primary" />
                <span>{payment.clientName}</span>
              </div>
              {payment.clientEmail && (
                <div className="flex items-center gap-2.5 font-medium text-neutral-600">
                  <Mail size={16} className="text-neutral-400" />
                  <span dir="ltr">{payment.clientEmail}</span>
                </div>
              )}
              {payment.senderPhone && (
                <div className="flex items-center gap-2.5 font-medium text-neutral-600">
                  <Phone size={16} className="text-neutral-400" />
                  <span dir="ltr">{payment.senderPhone}</span>
                </div>
              )}
            </div>
          </DetailsSection>

          <DetailsSection title="سجل التحقق المالي">
            <BookingTimeline items={payment.timeline} />
          </DetailsSection>
        </div>
      </div>

      <ConfirmDialog
        isOpen={isRejectOpen}
        title="رفض إيصال الدفع"
        description={`سيتم رفض الإيصال الخاص بالحجز #${payment.bookingCode}. يرجى كتابة سبب الرفض ليظهر في السجل.`}
        confirmLabel={submitting ? 'جاري التنفيذ...' : 'تأكيد الرفض'}
        requireReason
        reason={reasonDraft}
        onReasonChange={setReasonDraft}
        reasonPlaceholder="مثال: المبلغ غير مطابق أو الصورة غير واضحة..."
        onConfirm={handleRejectConfirm}
        onClose={() => setIsRejectOpen(false)}
      />
    </div>
  )
}
