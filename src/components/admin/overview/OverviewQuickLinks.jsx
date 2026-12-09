import { Link } from 'react-router-dom'
import { CalendarCheck, FolderPlus, MapPin, Plus } from 'lucide-react'

const QUICK_LINKS = [
  {
    to: '/admin/spaces/create',
    label: 'إضافة مساحة جديدة',
    iconClass: 'bg-primary-50 text-primary',
    Icon: Plus,
  },
  {
    to: '/admin/bookings',
    label: 'مراجعة الحجوزات',
    iconClass: 'bg-amber-50 text-amber-700',
    Icon: CalendarCheck,
  },
  {
    to: '/admin/categories',
    label: 'إدارة التصنيفات',
    iconClass: 'bg-secondary-50 text-secondary-700',
    Icon: FolderPlus,
  },
  {
    to: '/admin/locations',
    label: 'المدن والمناطق',
    iconClass: 'bg-tertiary-50 text-tertiary',
    Icon: MapPin,
  },
]

export default function OverviewQuickLinks() {
  return (
    <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {QUICK_LINKS.map(({ to, label, iconClass, Icon }) => (
        <Link
          key={to}
          to={to}
          className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-xs hover:border-primary/40 flex items-center gap-3 transition-colors"
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconClass}`}
          >
            <Icon size={18} />
          </div>
          <span className="text-xs sm:text-sm font-extrabold text-neutral">
            {label}
          </span>
        </Link>
      ))}
    </section>
  )
}

