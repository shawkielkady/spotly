import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarCheck, Info } from 'lucide-react'

function getDaysBetween(start, end) {
  if (!start || !end) return 0
  const s = new Date(start)
  const e = new Date(end)
  const diff = Math.round((e - s) / (1000 * 60 * 60 * 24))
  return diff > 0 ? diff : 0
}

export default function SpaceBookingCard({ space, settings }) {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const days = getDaysBetween(startDate, endDate) || space.minBookingDays || 1
  const dailyPrice = space.pricePerDay || 0
  const subtotal = dailyPrice * days

  const feeType = settings?.serviceFeeType || 'percentage'
  const feeValue = settings?.serviceFeeValue ?? 10
  const vatPercentage = settings?.vatPercentage ?? 14

  const serviceFee =
    feeType === 'percentage'
      ? Math.round((subtotal * feeValue) / 100)
      : Number(feeValue)
  const vat = Math.round((subtotal * vatPercentage) / 100)
  const total = subtotal + serviceFee + vat

  const minDaysError =
    startDate &&
    endDate &&
    getDaysBetween(startDate, endDate) > 0 &&
    getDaysBetween(startDate, endDate) < (space.minBookingDays || 1)

  const checkoutUrl = `/checkout?spaceId=${encodeURIComponent(space.id)}${
    startDate ? `&start=${startDate}` : ''
  }${endDate ? `&end=${endDate}` : ''}`

  return (
    <aside className="lg:sticky lg:top-24 bg-white rounded-2xl p-5 sm:p-6 border border-neutral-100 shadow-sm space-y-5">
      {/* Price & Availability */}
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-neutral-100">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-extrabold text-primary">
            {dailyPrice.toLocaleString()} جنيه
          </span>
          <span className="text-xs font-medium text-neutral-500">/ يوم</span>
        </div>

        <span className="bg-secondary-100 text-secondary-700 text-[11px] font-bold px-2.5 py-1 rounded-full">
          متاح للحجز الفوري
        </span>
      </div>

      {/* Date Inputs */}
      <div className="space-y-3">
        <div className="space-y-1">
          <label className="block text-xs font-bold text-neutral-500">
            تاريخ البدء
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-bold text-neutral outline-none focus:bg-white focus:border-primary"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-xs font-bold text-neutral-500">
            تاريخ الانتهاء
          </label>
          <input
            type="date"
            value={endDate}
            min={startDate || undefined}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-bold text-neutral outline-none focus:bg-white focus:border-primary"
          />
        </div>

        {minDaysError && (
          <p className="text-xs font-bold text-danger">
            الحد الأدنى لحجز هذه المساحة هو {space.minBookingDays} أيام.
          </p>
        )}
      </div>

      {/* Price Breakdown */}
      <div className="space-y-2.5 text-xs sm:text-sm pt-2 border-t border-neutral-100">
        <div className="flex items-center justify-between text-neutral-600">
          <span>
            {dailyPrice.toLocaleString()} جنيه × {days} أيام
          </span>
          <span className="font-bold text-neutral">
            {subtotal.toLocaleString()} جنيه
          </span>
        </div>
        <div className="flex items-center justify-between text-neutral-600">
          <span>رسوم الخدمة والتشغيل</span>
          <span className="font-bold text-neutral">
            {serviceFee.toLocaleString()} جنيه
          </span>
        </div>
        <div className="flex items-center justify-between text-neutral-600">
          <span>ضريبة القيمة المضافة ({vatPercentage}%)</span>
          <span className="font-bold text-neutral">
            {vat.toLocaleString()} جنيه
          </span>
        </div>

        <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
          <span className="text-base font-extrabold text-neutral">
            الإجمالي التقديري
          </span>
          <span className="text-lg font-extrabold text-primary">
            {total.toLocaleString()} جنيه
          </span>
        </div>
      </div>

      {/* Request Booking CTA */}
      <Link
        to={checkoutUrl}
        className="w-full h-12 rounded-xl bg-linear-to-br from-primary to-tertiary text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(108,99,255,0.28)] hover:shadow-[0_8px_20px_rgba(108,99,255,0.36)] active:scale-98 transition-all"
      >
        <CalendarCheck size={18} />
        <span>اطلب الحجز</span>
      </Link>

      {/* Info Note */}
      <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100 flex items-start gap-2 text-[11px] font-medium text-neutral-500 leading-relaxed">
        <Info size={15} className="text-neutral-400 shrink-0 mt-0.5" />
        <span>إرسال طلب الحجز مجاني تماماً ويخضع لموافقة الإدارة.</span>
      </div>
    </aside>
  )
}
