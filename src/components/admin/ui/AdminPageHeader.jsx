import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

export default function AdminPageHeader({
  breadcrumbs = [],
  title,
  description,
  actions,
}) {
  return (
    <div className="mb-6">
      {breadcrumbs.length > 0 && (
        <nav
          aria-label="مسار التنقل"
          className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-neutral-500 mb-2"
        >
          {breadcrumbs.map((item, idx) => {
            const isLast = idx === breadcrumbs.length - 1
            return (
              <span key={item.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronLeft size={14} className="text-neutral-400" />}
                {item.to && !isLast ? (
                  <Link
                    to={item.to}
                    className="hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={isLast ? 'text-primary font-bold' : ''}>
                    {item.label}
                  </span>
                )}
              </span>
            )
          })}
        </nav>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-neutral">
            {title}
          </h1>
          {description && (
            <p className="text-xs sm:text-sm font-medium text-neutral-500 mt-1">
              {description}
            </p>
          )}
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}

