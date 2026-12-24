import { CheckCircle2, Clock, Loader, MessageSquareWarning } from 'lucide-react'

export default function ComplaintsStatsBar({ complaints = [] }) {
  const total = complaints.length
  const pending = complaints.filter((c) => c.status === 'pending').length
  const inProgress = complaints.filter((c) => c.status === 'in_progress').length
  const resolvedOrClosed = complaints.filter(
    (c) => c.status === 'resolved' || c.status === 'closed'
  ).length

  const stats = [
    {
      label: 'إجمالي الشكاوى',
      value: total,
      Icon: MessageSquareWarning,
      badgeClass: 'bg-primary-50 text-primary',
    },
    {
      label: 'قيد المراجعة',
      value: pending,
      Icon: Clock,
      badgeClass: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'جاري المعالجة',
      value: inProgress,
      Icon: Loader,
      badgeClass: 'bg-sky-50 text-sky-700',
    },
    {
      label: 'تم الحل / مغلقة',
      value: resolvedOrClosed,
      Icon: CheckCircle2,
      badgeClass: 'bg-secondary-100 text-secondary-700',
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map(({ label, value, Icon, badgeClass }) => (
        <div
          key={label}
          className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs flex items-center justify-between gap-3"
        >
          <div>
            <span className="block text-xs font-semibold text-neutral-500">
              {label}
            </span>
            <span className="block text-xl sm:text-2xl font-extrabold text-neutral mt-1">
              {value}
            </span>
          </div>
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${badgeClass}`}
          >
            <Icon size={18} />
          </div>
        </div>
      ))}
    </div>
  )
}

