import DetailsSection from '../ui/DetailsSection'
import FormField from '../ui/FormField'

export default function InstapaySettingsCard({
  instapay,
  onChange,
  phoneError,
}) {
  return (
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
              onChange({ ...instapay, receiverName: e.target.value })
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
              onChange({ ...instapay, receiverPhone: e.target.value })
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
  )
}

