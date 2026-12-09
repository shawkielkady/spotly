import { AlertCircle, Loader2, X } from 'lucide-react'
import FormField from '../ui/FormField'

export default function LocationFormModal({
  modalMode,
  cities,
  formState,
  submitting = false,
  error = null,
  onChange,
  onSubmit,
  onClose,
}) {
  if (!modalMode) return null

  const isCity = modalMode.type === 'city'
  const isEditing = Boolean(modalMode.item?.id)

  return (
    <div
      className="fixed inset-0 z-120 flex items-center justify-center p-4 bg-neutral/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <form
        onSubmit={onSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl border border-neutral-100 space-y-4"
      >
        <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
          <h3 className="text-base font-extrabold text-neutral">
            {isCity
              ? isEditing
                ? 'تعديل المدينة'
                : 'إضافة مدينة جديدة'
              : isEditing
                ? 'تعديل المنطقة'
                : 'إضافة منطقة جديدة'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:bg-neutral-100 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200/70 flex items-center gap-2 text-xs font-bold text-danger">
            <AlertCircle size={15} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <FormField label={isCity ? 'اسم المدينة' : 'اسم المنطقة'} required>
          <input
            type="text"
            required
            minLength={2}
            maxLength={100}
            value={formState.name}
            onChange={(e) => onChange({ ...formState, name: e.target.value })}
            className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          />
        </FormField>

        <FormField label="الرابط المختصر (Slug)" required>
          <input
            type="text"
            dir="ltr"
            required
            value={formState.slug}
            onChange={(e) => onChange({ ...formState, slug: e.target.value })}
            className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral text-right outline-none focus:bg-white focus:border-primary"
          />
        </FormField>

        {!isCity && (
          <FormField label="المدينة التابعة" required>
            <select
              required
              value={formState.cityId}
              onChange={(e) =>
                onChange({ ...formState, cityId: e.target.value })
              }
              className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
            >
              <option value="" disabled>
                اختر المدينة...
              </option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </FormField>
        )}

        <FormField label="ترتيب الظهور">
          <input
            type="number"
            min="0"
            value={formState.sortOrder}
            onChange={(e) =>
              onChange({ ...formState, sortOrder: Number(e.target.value) })
            }
            className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          />
        </FormField>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-50"
          >
            إلغاء
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold cursor-pointer hover:bg-primary-600 disabled:opacity-60"
          >
            {submitting && <Loader2 size={14} className="animate-spin" />}
            <span>حفظ</span>
          </button>
        </div>
      </form>
    </div>
  )
}
