import { Calendar, Mail, Phone } from 'lucide-react'
import DetailsSection from '../ui/DetailsSection'
import StatusBadge from '../ui/StatusBadge'

export default function UserProfileCard({ user, status }) {
  return (
    <div className="space-y-6">
      <DetailsSection
        title="المعلومات الشخصية"
        actions={<StatusBadge status={status} />}
      >
        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-14 h-14 rounded-full bg-primary-100 text-primary text-base font-extrabold flex items-center justify-center shrink-0">
            {user.initials}
          </div>
          <div>
            <h3 className="text-base font-extrabold text-neutral">
              {user.fullName}
            </h3>
            <div className="mt-1">
              <StatusBadge status={user.role} />
            </div>
          </div>
        </div>

        <div className="space-y-3 text-xs sm:text-sm pt-4 border-t border-neutral-100">
          <div className="flex items-center gap-2.5 text-neutral-600 font-medium">
            <Mail size={16} className="text-neutral-400 shrink-0" />
            <span dir="ltr">{user.email}</span>
          </div>
          <div className="flex items-center gap-2.5 text-neutral-600 font-medium">
            <Phone size={16} className="text-neutral-400 shrink-0" />
            <span dir="ltr">{user.phone}</span>
          </div>
          <div className="flex items-center gap-2.5 text-neutral-600 font-medium">
            <Calendar size={16} className="text-neutral-400 shrink-0" />
            <span>تاريخ التسجيل: {user.registeredAt}</span>
          </div>
        </div>
      </DetailsSection>

      <DetailsSection title="ملخص نشاط الحساب">
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100">
            <span className="block text-lg font-extrabold text-primary">
              {user.bookingsCount}
            </span>
            <span className="text-[11px] font-semibold text-neutral-500">
              الحجوزات
            </span>
          </div>
          <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100">
            <span className="block text-lg font-extrabold text-neutral">
              {user.reviewsCount}
            </span>
            <span className="text-[11px] font-semibold text-neutral-500">
              التقييمات
            </span>
          </div>
          <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100">
            <span className="block text-sm font-extrabold text-secondary-700 mt-1">
              {user.totalSpent.toLocaleString()} ج.م
            </span>
            <span className="text-[11px] font-semibold text-neutral-500">
              الإنفاق
            </span>
          </div>
        </div>
      </DetailsSection>
    </div>
  )
}

