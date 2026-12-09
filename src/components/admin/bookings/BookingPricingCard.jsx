import DetailsSection from '../ui/DetailsSection'

export default function BookingPricingCard({ booking }) {
  return (
    <DetailsSection title="تفصيل التكلفة">
      <div className="space-y-2.5 text-xs sm:text-sm">
        <div className="flex items-center justify-between text-neutral-600">
          <span>
            السعر اليومي ({booking.dailyPrice.toLocaleString()} ج.م ×{' '}
            {booking.days} أيام)
          </span>
          <span className="font-bold text-neutral">
            {booking.subtotal.toLocaleString()} ج.م
          </span>
        </div>
        <div className="flex items-center justify-between text-neutral-600">
          <span>رسوم الخدمة</span>
          <span className="font-bold text-neutral">
            {booking.serviceFee.toLocaleString()} ج.م
          </span>
        </div>
        <div className="flex items-center justify-between text-neutral-600">
          <span>ضريبة القيمة المضافة (14%)</span>
          <span className="font-bold text-neutral">
            {booking.vat.toLocaleString()} ج.م
          </span>
        </div>
        <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
          <span className="text-base font-extrabold text-neutral">
            الإجمالي النهائي
          </span>
          <span className="text-xl font-extrabold text-primary">
            {booking.total.toLocaleString()} ج.م
          </span>
        </div>
      </div>
    </DetailsSection>
  )
}

