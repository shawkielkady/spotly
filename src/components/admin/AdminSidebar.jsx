import { Link, NavLink } from 'react-router-dom'
import {
  ArrowRight,
  CalendarCheck,
  CreditCard,
  FolderTree,
  LayoutDashboard,
  MapPin,
  MessageSquareQuote,
  MessageSquareWarning,
  Settings,
  Store,
  Users,
  X,
} from 'lucide-react'

const ADMIN_NAV_ITEMS = [
  { label: 'نظرة عامة', to: '/admin', end: true, Icon: LayoutDashboard },
  { label: 'المساحات التجارية', to: '/admin/spaces', Icon: Store },
  { label: 'الحجوزات', to: '/admin/bookings', Icon: CalendarCheck },
  { label: 'المدفوعات', to: '/admin/payments', Icon: CreditCard },
  { label: 'التصنيفات', to: '/admin/categories', Icon: FolderTree },
  { label: 'المدن والمناطق', to: '/admin/locations', Icon: MapPin },
  { label: 'المستخدمون', to: '/admin/users', Icon: Users },
  { label: 'التقييمات', to: '/admin/reviews', Icon: MessageSquareQuote },
  { label: 'الشكاوى', to: '/admin/complaints', Icon: MessageSquareWarning },
  { label: 'الإعدادات', to: '/admin/settings', Icon: Settings },
]

export default function AdminSidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile Backdrop */}
      <div
        className={`lg:hidden fixed inset-0 z-99 bg-neutral/45 backdrop-blur-xs transition-all duration-300 ${
          isOpen
            ? 'opacity-100 visible pointer-events-auto'
            : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 right-0 z-100 lg:z-30 h-screen w-68 bg-neutral text-white flex flex-col justify-between shrink-0 transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col min-h-0 flex-1">
          {/* Brand Header */}
          <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between shrink-0">
            <Link to="/admin" onClick={onClose} className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center font-extrabold text-white shadow-sm">
                S
              </div>
              <div>
                <span className="block text-lg font-extrabold leading-none">
                  Spotly
                </span>
                <span className="block text-[11px] font-medium text-neutral-300 mt-1">
                  لوحة تحكم الإدارة
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              aria-label="إغلاق القائمة"
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation */}
          <nav
            aria-label="قائمة الإدارة"
            className="p-4 space-y-1 overflow-y-auto flex-1"
          >
            {ADMIN_NAV_ITEMS.map(({ label, to, end, Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={onClose}
                className={({ isActive }) =>
                  `w-full px-3.5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2.5 transition-colors ${
                    isActive
                      ? 'bg-primary text-white shadow-[0_4px_14px_rgba(108,99,255,0.35)]'
                      : 'text-neutral-300 hover:bg-white/8 hover:text-white'
                  }`
                }
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Back to Public Site */}
        <div className="p-4 border-t border-white/10 shrink-0">
          <Link
            to="/"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 hover:bg-white/15 text-neutral-200 hover:text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowRight size={16} />
            <span>العودة للموقع الرئيسي</span>
          </Link>
        </div>
      </aside>
    </>
  )
}
