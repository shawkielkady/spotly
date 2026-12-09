import { AlertCircle, CheckCircle2, Loader2, Save } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import PricingSettingsCard from './settings/PricingSettingsCard'
import InstapaySettingsCard from './settings/InstapaySettingsCard'
import useAdminSettings from './settings/useAdminSettings'

export default function AdminSettings() {
  const {
    loading,
    submitting,
    saved,
    error,
    pricing,
    instapay,
    serviceFeeError,
    phoneError,
    handlePricingChange,
    handleInstapayChange,
    handleReset,
    handleSubmit,
  } = useAdminSettings()

  return (
    <div className="space-y-6 max-w-4xl">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'الإعدادات' },
        ]}
        title="إعدادات المنصة"
        description="تهيئة إعدادات التسعير ورسوم الخدمة وبيانات التحويل الرسمية عبر InstaPay."
      />

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200/70 px-4 py-3 flex items-center gap-2 text-xs sm:text-sm font-bold text-danger">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {saved && (
        <div className="rounded-xl bg-secondary-50 border border-secondary-200 px-4 py-3 flex items-center gap-2 text-xs sm:text-sm font-bold text-secondary-800">
          <CheckCircle2 size={18} className="shrink-0" />
          <span>تم حفظ إعدادات المنصة بنجاح.</span>
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs p-12 flex flex-col items-center justify-center gap-2 text-neutral-500">
          <Loader2 size={24} className="animate-spin text-primary" />
          <span className="text-xs sm:text-sm font-bold">
            جاري تحميل الإعدادات...
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <PricingSettingsCard
            pricing={pricing}
            onChange={handlePricingChange}
            serviceFeeError={serviceFeeError}
          />

          <InstapaySettingsCard
            instapay={instapay}
            onChange={handleInstapayChange}
            phoneError={phoneError}
          />

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleReset}
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral text-sm font-bold hover:bg-neutral-50 cursor-pointer disabled:opacity-50"
            >
              إلغاء التغييرات
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-600 text-white text-sm font-bold cursor-pointer transition-colors disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Save size={16} />
              )}
              <span>حفظ الإعدادات</span>
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
