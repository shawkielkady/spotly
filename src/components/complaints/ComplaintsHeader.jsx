import { MessageSquareWarning, Plus, X } from 'lucide-react'

export default function ComplaintsHeader({ isFormOpen, onToggleForm }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <div className="inline-flex items-center gap-1.5 text-primary text-xs font-bold mb-1">
          <MessageSquareWarning size={14} />
          <span>الدعم والشكاوى</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral mb-1">
          الشكاوى والمتابعة
        </h1>
        <p className="text-xs sm:text-sm font-medium text-neutral-500">
          قدّم شكوى متعلقة بمساحة قمت باستئجارها أو شكوى عامة حول المنصة وتابع
          حالتها خطوة بخطوة.
        </p>
      </div>

      <button
        type="button"
        onClick={onToggleForm}
        className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all self-start sm:self-auto shrink-0 cursor-pointer ${
          isFormOpen
            ? 'bg-white border border-neutral-200 text-neutral hover:border-primary'
            : 'bg-linear-to-br from-primary to-tertiary text-white shadow-[0_4px_12px_rgba(108,99,255,0.28)] hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(108,99,255,0.36)] active:scale-95'
        }`}
      >
        {isFormOpen ? <X size={18} /> : <Plus size={18} />}
        <span>{isFormOpen ? 'إغلاق النموذج' : 'تقديم شكوى جديدة'}</span>
      </button>
    </div>
  )
}

