export default function StatCard({
  label,
  value,
  subtext,
  iconBg = 'bg-primary-100 text-primary',
  Icon,
}) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-xs flex items-start justify-between gap-3">
      <div className="min-w-0">
        <span className="block text-xs font-semibold text-neutral-500 mb-1 truncate">
          {label}
        </span>
        <span className="block text-xl sm:text-2xl font-extrabold text-neutral mb-1.5">
          {value}
        </span>
        {subtext && (
          <span className="inline-block text-[11px] font-bold text-neutral-500 bg-neutral-50 px-2.5 py-0.5 rounded-full border border-neutral-100">
            {subtext}
          </span>
        )}
      </div>

      {Icon && (
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}
        >
          <Icon size={20} />
        </div>
      )}
    </div>
  )
}

