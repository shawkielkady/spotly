import { AlertTriangle, X } from 'lucide-react'

export default function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = 'تأكيد',
  cancelLabel = 'إلغاء',
  variant = 'danger',
  requireReason = false,
  reason = '',
  onReasonChange,
  reasonPlaceholder = 'اكتب السبب هنا...',
  onConfirm,
  onClose,
}) {
  if (!isOpen) return null

  const confirmClass =
    variant === 'primary'
      ? 'bg-primary hover:bg-primary-600 text-white'
      : variant === 'secondary'
        ? 'bg-secondary hover:bg-secondary-600 text-white'
        : 'bg-danger hover:bg-red-700 text-white'

  return (
    <div
      className="fixed inset-0 z-120 flex items-center justify-center p-4 bg-neutral/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl border border-neutral-100 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                variant === 'danger'
                  ? 'bg-red-50 text-danger'
                  : 'bg-primary-50 text-primary'
              }`}
            >
              <AlertTriangle size={20} />
            </div>
            <h3 className="text-base font-extrabold text-neutral">{title}</h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="p-1.5 rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {description && (
          <p className="text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed">
            {description}
          </p>
        )}

        {requireReason && (
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-neutral">
              السبب
            </label>
            <textarea
              rows={3}
              value={reason}
              onChange={(e) => onReasonChange?.(e.target.value)}
              placeholder={reasonPlaceholder}
              className="w-full p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
            />
          </div>
        )}

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral text-xs sm:text-sm font-bold cursor-pointer transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm?.()
              onClose?.()
            }}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${confirmClass}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

