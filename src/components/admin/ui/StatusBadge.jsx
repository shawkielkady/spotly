const VARIANT_MAP = {
  // Space statuses
  published: { label: 'منشورة', classes: 'bg-secondary-100 text-secondary-800' },
  draft: { label: 'مسودة', classes: 'bg-neutral-100 text-neutral-600' },
  archived: { label: 'مؤرشفة', classes: 'bg-neutral-100 text-neutral-500' },
  pending: { label: 'قيد المراجعة', classes: 'bg-amber-50 text-amber-700 border border-amber-200/70' },

  // Featured
  featured: { label: 'مميزة', classes: 'bg-primary-100 text-primary' },
  standard: { label: 'عادية', classes: 'bg-neutral-100 text-neutral-500' },

  // Booking statuses
  approved: { label: 'مقبول', classes: 'bg-secondary-100 text-secondary-800' },
  rejected: { label: 'مرفوض', classes: 'bg-red-50 text-danger border border-red-200/60' },
  cancelled: { label: 'ملغي', classes: 'bg-neutral-100 text-neutral-500' },
  completed: { label: 'مكتمل', classes: 'bg-primary-100 text-primary' },

  // Payment statuses
  pending_verification: {
    label: 'بانتظار التحقق',
    classes: 'bg-amber-50 text-amber-700 border border-amber-200/70',
  },
  verified: { label: 'تم التحقق', classes: 'bg-secondary-100 text-secondary-800' },

  // Complaint statuses
  in_progress: {
    label: 'جاري المعالجة',
    classes: 'bg-sky-50 text-sky-700 border border-sky-200/70',
  },
  resolved: {
    label: 'تم الحل',
    classes: 'bg-secondary-100 text-secondary-800',
  },
  closed: {
    label: 'مغلقة',
    classes: 'bg-neutral-100 text-neutral-500',
  },

  // General active/inactive & visibility
  active: { label: 'نشط', classes: 'bg-secondary-100 text-secondary-800' },
  inactive: { label: 'غير نشط', classes: 'bg-neutral-100 text-neutral-500' },
  visible: { label: 'ظاهر', classes: 'bg-secondary-100 text-secondary-800' },
  hidden: { label: 'مخفي', classes: 'bg-neutral-100 text-neutral-500' },

  // User roles (Only Client & Admin)
  client: { label: 'عميل', classes: 'bg-primary-50 text-primary' },
  admin: { label: 'مدير', classes: 'bg-neutral text-white' },
}

export default function StatusBadge({ status, customLabel }) {
  const config = VARIANT_MAP[status] || {
    label: customLabel || status,
    classes: 'bg-neutral-100 text-neutral-600',
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap ${config.classes}`}
    >
      {customLabel || config.label}
    </span>
  )
}

