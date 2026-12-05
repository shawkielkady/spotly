import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({
  currentPage = 1,
  totalPages = 3,
  totalLabel,
  onPageChange,
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      {totalLabel ? (
        <span className="text-xs font-semibold text-neutral-500">
          {totalLabel}
        </span>
      ) : (
        <span />
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange?.(Math.max(1, currentPage - 1))}
          aria-label="الصفحة السابقة"
          className="w-9 h-9 rounded-lg bg-white border border-neutral-200 text-neutral-600 flex items-center justify-center hover:border-primary hover:text-primary transition-colors cursor-pointer"
        >
          <ChevronRight size={16} />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange?.(page)}
            className={`w-9 h-9 rounded-lg text-sm font-bold flex items-center justify-center transition-colors cursor-pointer ${
              currentPage === page
                ? 'bg-primary text-white shadow-[0_4px_12px_rgba(108,99,255,0.25)]'
                : 'bg-white border border-neutral-200 text-neutral-700 hover:border-primary hover:text-primary'
            }`}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange?.(Math.min(totalPages, currentPage + 1))}
          aria-label="الصفحة التالية"
          className="w-9 h-9 rounded-lg bg-white border border-neutral-200 text-neutral-600 flex items-center justify-center hover:border-primary hover:text-primary transition-colors cursor-pointer"
        >
          <ChevronLeft size={16} />
        </button>
      </div>
    </div>
  )
}
