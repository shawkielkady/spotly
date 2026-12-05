import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
  Smartphone,
  User,
  XCircle,
} from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DetailsSection from './ui/DetailsSection'
import StatusBadge from './ui/StatusBadge'
import BookingTimeline from './ui/BookingTimeline'
import PaymentReceiptPreview from './ui/PaymentReceiptPreview'
import ConfirmDialog from './ui/ConfirmDialog'
import { PAYMENTS_DATA } from '../../data/admin/paymentsData'

export default function AdminPaymentDetails() {
  const { id } = useParams()
  const initialPayment =
    PAYMENTS_DATA.find((p) => String(p.id) === String(id)) || PAYMENTS_DATA[0]

  const [status, setStatus] = useState(initialPayment.status)
  const [rejectionReason, setRejectionReason] = useState(
    initialPayment.rejectionReason || ''
  )
  const [isRejectOpen, setIsRejectOpen] = useState(false)
  const [reasonDraft, setReasonDraft] = useState('')

  const handleRejectConfirm = () => {
    setStatus('rejected')
    setRejectionReason(reasonDraft || 'تعذر التحقق من الإيصال المرفق.')
    setReasonDraft('')
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'المدفوعات', to: '/admin/payments' },
          { label: initialPayment.id },
        ]}
        title={`تفاصيل الدفع ${initialPayment.id}`}
        description={`تاريخ الإرسال: ${initialPayment.submittedAt}`}
        actions={
          <>
            <Link
              to="/admin/payments"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary"
            >
              <ArrowRight size={16} />
              <span>رجوع</span>
            </Link>

            <button
              type="button"
              onClick={() => setStatus('verified')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-secondary hover:bg-secondary-600 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              <CheckCircle2 size={16} />
              <span>تأكيد الدفع</span>
            </button>

            <button
              type="button"
              onClick={() => setIsRejectOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-danger text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              <XCircle size={16} />
              <span>رفض الإيصال</span>
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 items-start">
        {/* Left: Receipt Preview & Payment Details */}
        <div className="space-y-6">
          <DetailsSection
            title="معاينة إيصال التحويل"
            subtitle="اضغط على زر التكبير لعرض الإيصال بالحجم الكامل"
            actions={<StatusBadge status={status} />}
          >
            <PaymentReceiptPreview
              image={initialPayment.receiptImage}
              alt={`إيصال الدفع ${initialPayment.id}`}
            />

            {status === 'rejected' && rejectionReason && (
              <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200/70 text-xs sm:text-sm">
                <span className="block font-extrabold text-danger mb-1">
                  سبب رفض الإيصال:
                </span>
                <p className="font-medium text-neutral-700">{rejectionReason}</p>
              </div>
            )}
          </DetailsSection>

          <DetailsSection title="تفاصيل عملية التحويل">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-neutral-500 text-xs mb-1">
                  المبلغ المحوّل
                </span>
                <span className="text-lg font-extrabold text-primary">
                  {initialPayment.amount.toLocaleString()} {initialPayment.currency}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-neutral-500 text-xs mb-1">
                  وسيلة الدفع
                </span>
                <span className="font-extrabold text-neutral inline-flex items-center gap-1.5">
                  <Smartphone size={15} className="text-primary" />
                  {initialPayment.method} ({initialPayment.senderIpa})
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-neutral-500 text-xs mb-1">
                  اسم المُرسل
                </span>
                <span className="font-bold text-neutral">
                  {initialPayment.senderName}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="block text-neutral-500 text-xs mb-1">
                  هاتف المُرسل
                </span>
                <span className="font-bold text-neutral" dir="ltr">
                  {initialPayment.senderPhone}
                </span>
              </div>
            </div>
          </DetailsSection>
        </div>

        {/* Right: Related Booking, Client & Timeline */}
        <div className="space-y-6">
          <DetailsSection title="الحجز المرتبط">
            <div className="flex items-center justify-between">
              <div>
                <span className="block text-xs text-neutral-500">رقم الحجز</span>
                <span className="text-base font-extrabold text-primary" dir="ltr">
                  #{initialPayment.bookingCode}
                </span>
              </div>
              <Link
                to={`/admin/bookings/${initialPayment.bookingId}`}
                className="px-3.5 py-2 rounded-xl bg-primary-50 text-primary text-xs font-bold hover:bg-primary-100 transition-colors"
              >
                عرض تفاصيل الحجز
              </Link>
            </div>
          </DetailsSection>

          <DetailsSection title="بيانات العميل">
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 font-bold text-neutral">
                <User size={16} className="text-primary" />
                <span>{initialPayment.clientName}</span>
              </div>
              <div className="flex items-center gap-2.5 font-medium text-neutral-600">
                <Mail size={16} className="text-neutral-400" />
                <span dir="ltr">{initialPayment.clientEmail}</span>
              </div>
              <div className="flex items-center gap-2.5 font-medium text-neutral-600">
                <Phone size={16} className="text-neutral-400" />
                <span dir="ltr">{initialPayment.senderPhone}</span>
              </div>
            </div>
          </DetailsSection>

          <DetailsSection title="سجل التحقق المالي">
            <BookingTimeline items={initialPayment.timeline} />
          </DetailsSection>
        </div>
      </div>

      <ConfirmDialog
        isOpen={isRejectOpen}
        title="رفض إيصال الدفع"
        description={`سيتم رفض الإيصال ${initialPayment.id}. يرجى كتابة سبب الرفض ليظهر في السجل.`}
        confirmLabel="تأكيد الرفض"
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

