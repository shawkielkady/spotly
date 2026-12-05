import { CheckCircle2, Clock } from 'lucide-react'

export default function BookingTimeline({ items = [] }) {
  return (
    <div className="space-y-4">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-start gap-3">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
              item.done
                ? 'bg-secondary-100 text-secondary-700'
                : 'bg-amber-50 text-amber-600'
            }`}
          >
            {item.done ? <CheckCircle2 size={15} /> : <Clock size={15} />}
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-neutral">
              {item.title}
            </p>
            <span className="text-[11px] font-medium text-neutral-500">
              {item.date}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

