import { useState } from 'react'
import { Loader2, Lock, Save } from 'lucide-react'
import DetailsSection from '../ui/DetailsSection'
import {
  COMPLAINT_STATUS_LABELS,
  COMPLAINT_STATUS_TRANSITIONS,
} from '../../../data/complaints'

export default function ComplaintStatusForm({
  status,
  adminNotes,
  submitting = false,
  onSave,
}) {
  const [nextStatus, setNextStatus] = useState(status)
  const [notesDraft, setNotesDraft] = useState(adminNotes || '')

  const allowedNext = COMPLAINT_STATUS_TRANSITIONS[status] || []
  const isClosed = status === 'closed'

  const statusOptions = [status, ...allowedNext.filter((s) => s !== status)]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isClosed || submitting) return
    onSave?.({
      status: nextStatus,
      adminNotes: notesDraft,
    })
  }

  return (
    <DetailsSection
      title="معالجة الشكوى وملاحظات الإدارة"
      subtitle="تحديث حالة الشكوى وإضافة ملاحظات داخلية (لا تظهر للعميل)"
    >
      {isClosed ? (
        <div className="space-y-4">
          <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-4 flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-neutral-600">
            <Lock size={16} className="text-neutral-500 shrink-0 mt-0.5" />
            <span>
              هذه الشكوى في حالة <strong>مغلقة</strong> ولا يمكن تغيير حالتها
              مرة أخرى وفق قواعد النظام.
            </span>
          </div>

          {adminNotes && (
            <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-3.5 space-y-1">
              <span className="block text-[11px] font-bold text-neutral-500">
                آخر ملاحظات الإدارة الداخلية:
              </span>
              <p className="text-xs sm:text-sm font-medium text-neutral-700 leading-relaxed whitespace-pre-line">
                {adminNotes}
              </p>
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-neutral">
              تغيير حالة الشكوى
            </label>
            <select
              value={nextStatus}
              onChange={(e) => setNextStatus(e.target.value)}
              disabled={submitting}
              className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-bold text-neutral outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15 disabled:opacity-60"
            >
              {statusOptions.map((s) => (
                <option key={s} value={s}>
                  {COMPLAINT_STATUS_LABELS[s] || s}
                  {s === status ? ' (الحالية)' : ''}
                </option>
              ))}
            </select>
            <span className="block text-[11px] font-medium text-neutral-400">
              الانتقالات المتاحة فقط حسب دورة حياة الشكوى.
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-neutral">
                ملاحظات الإدارة الداخلية (اختياري)
              </label>
              <span className="text-[11px] font-bold text-neutral-400">
                {notesDraft.length}/1000
              </span>
            </div>
            <textarea
              rows={4}
              maxLength={1000}
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              disabled={submitting}
              placeholder="سجّل الإجراءات المتخذة أو تفاصيل التواصل مع العميل (تظهر للإدارة فقط)..."
              className="w-full p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-medium text-neutral outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15 resize-none disabled:opacity-60"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-11 rounded-xl bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Save size={15} />
            )}
            <span>{submitting ? 'جاري الحفظ...' : 'حفظ التحديث'}</span>
          </button>
        </form>
      )}
    </DetailsSection>
  )
}
