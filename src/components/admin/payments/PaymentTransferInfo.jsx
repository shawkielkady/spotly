import { Smartphone } from 'lucide-react'
import DetailsSection from '../ui/DetailsSection'

export default function PaymentTransferInfo({ payment }) {
  return (
    <DetailsSection title="تفاصيل عملية التحويل">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
          <span className="block text-neutral-500 text-xs mb-1">
            المبلغ المحوّل
          </span>
          <span className="text-lg font-extrabold text-primary">
            {payment.amount.toLocaleString()} {payment.currency}
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
          <span className="block text-neutral-500 text-xs mb-1">
            وسيلة الدفع
          </span>
          <span className="font-extrabold text-neutral inline-flex items-center gap-1.5">
            <Smartphone size={15} className="text-primary" />
            {payment.method} ({payment.senderIpa})
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
          <span className="block text-neutral-500 text-xs mb-1">اسم المُرسل</span>
          <span className="font-bold text-neutral">{payment.senderName}</span>
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
          <span className="block text-neutral-500 text-xs mb-1">
            هاتف المُرسل
          </span>
          <span className="font-bold text-neutral" dir="ltr">
            {payment.senderPhone}
          </span>
        </div>
      </div>
    </DetailsSection>
  )
}

