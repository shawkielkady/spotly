import { Inbox } from 'lucide-react'

export default function EmptyState({
  title = 'لا توجد عناصر',
  description = 'لم يتم العثور على أي نتائج مطابقة.',
  action,
}) {
  return (
    <div className="py-14 px-6 flex flex-col items-center justify-center text-center">
      <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-neutral-400 flex items-center justify-center mb-3">
        <Inbox size={24} />
      </div>
      <h3 className="text-sm sm:text-base font-extrabold text-neutral mb-1">
        {title}
      </h3>
      <p className="text-xs sm:text-sm font-medium text-neutral-500 max-w-sm">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

