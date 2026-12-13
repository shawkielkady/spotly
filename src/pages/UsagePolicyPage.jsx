import { Link } from 'react-router-dom'
import { ArrowRight, Lock, ShieldCheck, UserCheck } from 'lucide-react'

const SECTIONS = [
  {
    title: '1. الغرض من المنصة ونطاق الاستخدام',
    body: 'تهدف منصة Spotly إلى تمكين العلامات التجارية ورواد الأعمال من استكشاف وحجز المساحات التجارية قصيرة الأجل (الأكشاك، المتاجر المؤقتة، وأجنحة المعارض) في المراكز التجارية والمواقع الحيوية داخل مصر بطريقة رقمية منظمة وشفافة.',
  },
  {
    title: '2. دقة بيانات الحساب والتسجيل',
    body: 'يلتزم المستخدم عند إنشاء حساب جديد بتقديم بيانات صحيحة ومحدثة (الاسم الكامل، البريد الإلكتروني، ورقم الهاتف)، والحفاظ على سرية بيانات الدخول وعدم مشاركتها مع أطراف غير مصرح لها.',
  },
  {
    title: '3. قواعد استخدام المساحات التجارية',
    body: 'يجب استخدام المساحة المحجوزة للنشاط التجاري المصرح به فقط ووفق المواصفات المتفق عليها في صفحة المساحة. يُمنع إجراء أي تعديلات إنشائية دائمة أو استخدام المساحة في أنشطة مخالفة للقانون المصري أو لوائح المركز التجاري المستضيف.',
  },
  {
    title: '4. خصوصية البيانات وأمان المدفوعات',
    body: 'تلتزم Spotly بحماية بيانات العملاء ومعلومات الحجوزات وإيصالات التحويل عبر InstaPay، ولا تُستخدم هذه البيانات إلا لأغراض إتمام الحجز والتحقق المالي وتقديم الدعم الفني للمستخدم.',
  },
  {
    title: '5. السلوك المحظور على المنصة',
    body: 'يُحظر إرسال طلبات حجز وهمية، أو رفع إيصالات تحويل مزورة أو غير مطابقة، أو نشر تقييمات مسيئة لا تعكس تجربة حقيقية. تحتفظ إدارة Spotly بحق تعليق أو إيقاف الحسابات المخالفة دون إشعار مسبق.',
  },
  {
    title: '6. تحديثات سياسة الاستخدام',
    body: 'قد تقوم إدارة Spotly بتحديث سياسة الاستخدام من وقت لآخر لمواكبة التطورات التشغيلية والتنظيمية، ويُعد استمرار استخدامك للمنصة موافقةً على النسخة المحدثة.',
  },
]

export default function UsagePolicyPage() {
  return (
    <div className="w-full min-h-screen bg-page/60 py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-neutral-100 shadow-xs space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary text-xs font-bold">
            <ShieldCheck size={15} />
            <span>السياسات والخصوصية</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral">
            سياسة الاستخدام لمنصة Spotly
          </h1>
          <p className="text-xs sm:text-sm font-medium text-neutral-500 leading-relaxed">
            تنظم هذه السياسة ضوابط استخدام منصة Spotly وحماية بيانات المستخدمين
            وإرشادات الاستفادة الآمنة من المساحات التجارية المتاحة.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center gap-2.5 text-xs font-bold text-neutral">
              <UserCheck size={16} className="text-primary shrink-0" />
              <span>حسابات موثقة للعملاء</span>
            </div>
            <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center gap-2.5 text-xs font-bold text-neutral">
              <Lock size={16} className="text-primary shrink-0" />
              <span>حماية كاملة للبيانات</span>
            </div>
            <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center gap-2.5 text-xs font-bold text-neutral">
              <ShieldCheck size={16} className="text-primary shrink-0" />
              <span>مراجعة يدوية لكل حجز</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-neutral-100 shadow-xs space-y-6">
          {SECTIONS.map((sec) => (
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
            to="/terms"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold hover:bg-primary-600 transition-colors"
          >
            <span>الاطلاع على الشروط والأحكام</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

