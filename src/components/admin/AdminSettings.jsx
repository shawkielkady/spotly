import { useState } from 'react'
import { CheckCircle2, Save } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DetailsSection from './ui/DetailsSection'
import FormField from './ui/FormField'
import { SETTINGS_DATA } from '../../data/admin/settingsData'

export default function AdminSettings() {
  const [pricing, setPricing] = useState(SETTINGS_DATA.pricing)
  const [instapay, setInstapay] = useState(SETTINGS_DATA.instapay)
  const [savedNotice, setSavedNotice] = useState(false)

  const serviceFeeError =
    pricing.serviceFeeValue < 0 ? 'يجب أن تكون القيمة موجبة' : ''
  const phoneError =
    instapay.receiverPhone && instapay.receiverPhone.length < 11
      ? 'يرجى إدخال رقم هاتف مصري صحيح مكون من 11 رقم'
      : ''

  const handleReset = () => {
    setPricing(SETTINGS_DATA.pricing)
    setInstapay(SETTINGS_DATA.instapay)
    setSavedNotice(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (serviceFeeError || phoneError) return
    setSavedNotice(true)
  }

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

      {savedNotice && (
        <div className="rounded-xl bg-secondary-50 border border-secondary-200 px-4 py-3 flex items-center gap-2 text-xs sm:text-sm font-bold text-secondary-800">
          <CheckCircle2 size={18} />
          <span>تم تحديث المعاينة الاستاتيك للإعدادات بنجاح.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Pricing Settings */}
        <DetailsSection
          title="إعدادات التسعير والضرائب"
          subtitle="تحديد رسوم الخدمة، ضريبة القيمة المضافة، وعملة المنصة."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="نوع رسوم الخدمة"
              hint="اختر ما إذا كانت الرسوم مبلغاً ثابتاً أم نسبة مئوية من الحجز"
            >
              <select
                value={pricing.serviceFeeType}
                onChange={(e) =>
                  setPricing({ ...pricing, serviceFeeType: e.target.value })
                }
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              >
                <option value="fixed">مبلغ ثابت (Fixed)</option>
                <option value="percentage">نسبة مئوية (Percentage)</option>
              </select>
            </FormField>

            <FormField
              label={
                pricing.serviceFeeType === 'percentage'
                  ? 'قيمة رسوم الخدمة (%)'
                  : 'قيمة رسوم الخدمة (ج.م)'
              }
              error={serviceFeeError}
              required
            >
              <input
                type="number"
                value={pricing.serviceFeeValue}
                onChange={(e) =>
                  setPricing({
                    ...pricing,
                    serviceFeeValue: Number(e.target.value),
                  })
                }
                className={`w-full h-11 px-3.5 rounded-xl bg-neutral-50 border text-sm font-semibold text-neutral outline-none focus:bg-white ${
                  serviceFeeError
                    ? 'border-danger focus:border-danger'
                    : 'border-neutral-200 focus:border-primary'
                }`}
              />
            </FormField>

            <FormField
              label="نسبة ضريبة القيمة المضافة (%)"
              hint="النسبة القياسية في مصر هي 14%"
              required
            >
              <input
                type="number"
                value={pricing.vatPercentage}
                onChange={(e) =>
                  setPricing({
                    ...pricing,
                    vatPercentage: Number(e.target.value),
                  })
                }
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              />
            </FormField>

            <FormField
              label="العملة الافتراضية"
              hint="العملة المستخدمة في عرض الأسعار والفواتير"
            >
              <select
                value={pricing.currency}
                onChange={(e) =>
                  setPricing({ ...pricing, currency: e.target.value })
                }
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              >
                <option value="EGP">جنيه مصري (EGP)</option>
              </select>
            </FormField>
          </div>
        </DetailsSection>

        {/* InstaPay Settings */}
        <DetailsSection
          title="إعدادات الدفع عبر إنستاباي (InstaPay)"
          subtitle="البيانات التي تظهر للعملاء في صفحة إتمام الدفع للتحويل إليها."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="اسم المستلم"
              hint="الاسم الظاهر للمحول في تطبيق InstaPay"
              required
            >
              <input
                type="text"
                value={instapay.receiverName}
                onChange={(e) =>
                  setInstapay({ ...instapay, receiverName: e.target.value })
                }
                className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              />
            </FormField>

            <FormField
              label="رقم هاتف المستلم"
              hint="رقم الهاتف المربوط بحساب InstaPay الرسمي"
              error={phoneError}
              required
            >
              <input
                type="tel"
                dir="ltr"
                value={instapay.receiverPhone}
                onChange={(e) =>
                  setInstapay({ ...instapay, receiverPhone: e.target.value })
                }
                className={`w-full h-11 px-3.5 rounded-xl bg-neutral-50 border text-sm font-semibold text-neutral text-right outline-none focus:bg-white ${
                  phoneError
                    ? 'border-danger focus:border-danger'
                    : 'border-neutral-200 focus:border-primary'
                }`}
              />
            </FormField>
          </div>
        </DetailsSection>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral text-sm font-bold hover:bg-neutral-50 cursor-pointer"
          >
            إلغاء التغييرات
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-600 text-white text-sm font-bold cursor-pointer transition-colors"
          >
            <Save size={16} />
            <span>حفظ الإعدادات</span>
          </button>
        </div>
      </form>
    </div>
  )
}
