import { Link } from 'react-router-dom'
import { ArrowRight, FileText } from 'lucide-react'

const TERMS_SECTIONS = [
  {
    title: '1. القبول والموافقة',
    body: 'بإنشائك حساباً على منصة Spotly أو إرسال طلب حجز لأي مساحة تجارية، فإنك تقر بقراءة هذه الشروط والأحكام والموافقة الكاملة على الالتزام بها.',
  },
  {
    title: '2. آلية الحجز والاعتماد الإداري',
    body: 'يبدأ كل حجز بحالة «قيد المراجعة» فور إرساله من العميل، ولا يُعد الحجز نهائياً أو ملزماً إلا بعد مراجعته واعتماده من إدارة Spotly. تظل عملية اعتماد الحجز منفصلة عن عملية التحقق المالي من الدفع.',
  },
  {
    title: '3. الأسعار والرسوم وضريبة القيمة المضافة',
    body: 'تُعرض جميع الأسعار بالجنيه المصري (EGP) وفق السعر اليومي للمساحة وعدد أيام الحجز، مضافاً إليها رسوم الخدمة والتشغيل وضريبة القيمة المضافة (VAT) المعلنة بوضوح في ملخص الحجز قبل التأكيد.',
  },
  {
    title: '4. الدفع عبر إنستاباي (InstaPay) والتحقق المالي',
    body: 'بعد اعتماد طلب الحجز، يلتزم العميل بتحويل المبلغ الإجمالي عبر InstaPay إلى الحساب الرسمي الموضح في صفحة الدفع، ورفع صورة واضحة لإيصال التحويل. تقوم الإدارة بمراجعة الإيصال وتأكيد الدفع أو رفضه مع بيان السبب.',
  },
  {
    title: '5. سياسة الإلغاء والاسترداد',
    body: 'يمكن للعميل إلغاء الحجز من صفحة «حجوزاتي» طالما كان في حالة «قيد المراجعة» أو «مقبول». تخضع طلبات استرداد المبالغ المحولة للمراجعة وفق السياسة المعلنة للمساحة ومدة الإشعار قبل بدء الحجز.',
  },
  {
    title: '6. تسليم المساحة والمسؤولية',
    body: 'يلتزم المستأجر باستلام المساحة في الموعد المحدد وتسليمها بالحالة التي استلمها عليها دون تلفيات، مع تحمل المسؤولية الكاملة عن البضائع والمعدات الخاصة بنشاطه طوال فترة الإيجار.',
  },
]

export default function TermsPage() {
  return (
    <div className="w-full min-h-screen bg-page/60 py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-neutral-100 shadow-xs space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary text-xs font-bold">
            <FileText size={15} />
            <span>الاتفاقية القانونية</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral">
            الشروط والأحكام
          </h1>
          <p className="text-xs sm:text-sm font-medium text-neutral-500 leading-relaxed">
            تحدد هذه الشروط والأحكام حقوق والتزامات كل من العميل ومنصة Spotly
            فيما يتعلق بحجز المساحات التجارية وإتمام المدفوعات.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-neutral-100 shadow-xs space-y-6">
          {TERMS_SECTIONS.map((sec) => (
            <section
              key={sec.title}
              className="pb-5 border-b border-neutral-100 last:border-b-0 last:pb-0 space-y-2"
            >
              <h2 className="text-base sm:text-lg font-extrabold text-neutral">
                {sec.title}
              </h2>
              <p className="text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary transition-colors"
          >
            <ArrowRight size={16} />
            <span>العودة للرئيسية</span>
          </Link>
          <Link
            to="/usage-policy"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold hover:bg-primary-600 transition-colors"
          >
            <span>الاطلاع على سياسة الاستخدام</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

