import DetailsSection from '../ui/DetailsSection'
import FormField from '../ui/FormField'

export default function PricingSettingsCard({
  pricing,
  onChange,
  serviceFeeError,
}) {
  return (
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
              onChange({ ...pricing, serviceFeeType: e.target.value })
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
              onChange({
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
              onChange({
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
            onChange={(e) => onChange({ ...pricing, currency: e.target.value })}
            className="w-full h-11 px-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
          >
            <option value="EGP">جنيه مصري (EGP)</option>
          </select>
        </FormField>
      </div>
    </DetailsSection>
  )
}

