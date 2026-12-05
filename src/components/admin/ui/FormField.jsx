export default function FormField({
  label,
  hint,
  error,
  required = false,
  children,
  className = '',
}) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="block text-xs font-bold text-neutral">
          {label}
          {required && <span className="text-danger ms-1">*</span>}
        </label>
      )}
      {children}
      {hint && !error && (
        <p className="text-[11px] font-medium text-neutral-500">{hint}</p>
      )}
      {error && (
        <p className="text-[11px] font-bold text-danger">{error}</p>
      )}
    </div>
  )
}

