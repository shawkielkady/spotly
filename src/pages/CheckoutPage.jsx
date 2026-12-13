import { AlertCircle, Loader2, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import CheckoutSchedule from '../components/checkout/CheckoutSchedule'
import CheckoutPayment from '../components/checkout/CheckoutPayment'
import CheckoutSummary from '../components/checkout/CheckoutSummary'
import { useCheckout } from '../components/checkout/useCheckout'

export default function CheckoutPage() {
  const {
    isPaymentMode,
    spaceId,
    bookingId,
    settings,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    senderName,
    setSenderName,
    senderPhone,
    setSenderPhone,
    receiptFile,
    setReceiptFile,
    agreed,
    setAgreed,
    pricing,
    summaryData,
    loading,
    submitting,
    error,
    handleSubmit,
  } = useCheckout()

  if (!spaceId && !bookingId) {
    return (
      <div className="w-full min-h-screen bg-page/60 py-12 px-4 sm:px-6">
        <div className="max-w-xl mx-auto bg-white rounded-2xl border border-neutral-100 p-8 text-center space-y-4">
          <AlertCircle size={32} className="text-primary mx-auto" />
          <h1 className="text-xl font-extrabold text-neutral">
            لم يتم تحديد مساحة أو حجز
          </h1>
          <p className="text-sm text-neutral-500 font-medium">
            يرجى اختيار مساحة تجارية أولاً أو التوجه إلى حجوزاتك لرفع إيصال
            الدفع.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              to="/explore"
              className="px-4 py-2.5 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold"
            >
              استكشف المساحات
            </Link>
            <Link
              to="/orders"
              className="px-4 py-2.5 rounded-xl bg-neutral-100 text-neutral text-xs sm:text-sm font-bold"
            >
              حجوزاتي
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full min-h-screen bg-page/60 py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Security Header */}
        <header className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-primary text-xs font-bold">
            <Lock size={14} />
            <span>صفحة دفع آمنة ومشفرة بالكامل</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral">
            {isPaymentMode
              ? 'رفع إيصال التحويل (InstaPay)'
              : 'إتمام حجز المساحة التجارية'}
          </h1>
          <p className="text-xs sm:text-sm font-medium text-neutral-500">
            {isPaymentMode
              ? 'أرفق صورة إيصال التحويل لتأكيد حجزك المعتمد.'
              : 'أنت على خطوة واحدة من إرسال طلب حجز مساحتك التجارية.'}
          </p>
        </header>

        {error && (
          <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-danger">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
            <Loader2 size={28} className="animate-spin text-primary" />
            <span className="text-sm font-bold">جاري تحميل بيانات الحجز...</span>
          </div>
        ) : (
          /* Main Content Grid */
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
            <div className="space-y-6">
              <CheckoutSchedule
                isPaymentMode={isPaymentMode}
                startDate={startDate}
                endDate={endDate}
                days={pricing.days}
                onStartDateChange={setStartDate}
                onEndDateChange={setEndDate}
              />
              <CheckoutPayment
                isPaymentMode={isPaymentMode}
                settings={settings}
                senderName={senderName}
                onSenderNameChange={setSenderName}
                senderPhone={senderPhone}
                onSenderPhoneChange={setSenderPhone}
                receiptFile={receiptFile}
                onReceiptFileChange={setReceiptFile}
                agreed={agreed}
                onAgreedChange={setAgreed}
              />
            </div>

            <CheckoutSummary
              isPaymentMode={isPaymentMode}
              summaryData={summaryData}
              pricing={pricing}
              submitting={submitting}
              onSubmit={handleSubmit}
            />
          </div>
        )}
      </div>
    </div>
  )
}
