import {
  Banknote,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  Sparkles,
  Store,
  Users,
} from 'lucide-react'
import StatCard from '../ui/StatCard'

const KPI_CARDS = [
  {
    label: 'إجمالي المساحات',
    value: '128',
    subtext: 'جميع المساحات المسجلة',
    iconBg: 'bg-primary-100 text-primary',
    Icon: Store,
  },
  {
    label: 'المساحات المنشورة',
    value: '96',
    subtext: '75% من الإجمالي',
    iconBg: 'bg-secondary-100 text-secondary-800',
    Icon: CheckCircle2,
  },
  {
    label: 'المساحات المميزة',
    value: '18',
    subtext: 'تظهر في الصفحة الرئيسية',
    iconBg: 'bg-tertiary-100 text-tertiary',
    Icon: Sparkles,
  },
  {
    label: 'إجمالي الحجوزات',
    value: '342',
    subtext: 'هذا العام',
    iconBg: 'bg-primary-50 text-primary',
    Icon: CalendarCheck,
  },
  {
    label: 'حجوزات بانتظار الموافقة',
    value: '14',
    subtext: 'تتطلب مراجعة الإدارة',
    iconBg: 'bg-amber-50 text-amber-700',
    Icon: Clock,
  },
  {
    label: 'إجمالي المستخدمين',
    value: '1,240',
    subtext: 'عملاء ومديرون',
    iconBg: 'bg-neutral-100 text-neutral',
    Icon: Users,
  },
  {
    label: 'إجمالي المدفوعات',
    value: '234,900 ج.م',
    subtext: 'عبر InstaPay',
    iconBg: 'bg-secondary-50 text-secondary-700',
    Icon: Banknote,
  },
  {
    label: 'مدفوعات بانتظار التحقق',
    value: '6',
    subtext: 'إيصالات قيد الفحص',
    iconBg: 'bg-amber-50 text-amber-700',
    Icon: CreditCard,
  },
]

export default function OverviewKpiGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {KPI_CARDS.map((card) => (
        <StatCard key={card.label} {...card} />
      ))}
    </div>
  )
}

