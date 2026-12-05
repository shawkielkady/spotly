export default function DetailsSection({ title, subtitle, actions, children }) {
  return (
    <section className="bg-white rounded-2xl p-5 sm:p-6 border border-neutral-100 shadow-xs space-y-4">
      {(title || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-neutral-100">
          <div>
            {title && (
              <h2 className="text-base font-extrabold text-neutral">{title}</h2>
            )}
            {subtitle && (
              <p className="text-xs font-medium text-neutral-500 mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div>{children}</div>
    </section>
  )
}

