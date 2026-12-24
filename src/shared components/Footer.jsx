import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'

const QUICK_LINKS = [
  { label: 'الرئيسية', to: '/' },
  { label: 'استكشف المساحات', to: '/spaces' },
  { label: 'كيف تعمل المنصة', to: '/how-it-works' },
  { label: 'حجوزاتي', to: '/orders' },
  { label: 'الشكاوى والدعم', to: '/complaints' },
]

const LEGAL_LINKS = [
  { label: 'سياسة الاستخدام', to: '/usage-policy' },
  { label: 'الشروط والأحكام', to: '/terms' },
  { label: 'تسجيل الدخول', to: '/login' },
  { label: 'إنشاء حساب جديد', to: '/register' },
]

export default function Footer() {
  return (
    <footer className="bg-white border-t border-neutral-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex flex-col">
              <span className="text-2xl font-extrabold text-primary leading-tight tracking-tight">
                Spotly
              </span>
              <span className="text-xs font-medium text-neutral-500">
                مساحتك التجارية تبدأ من هنا
              </span>
            </Link>

            <p className="text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed max-w-md">
              منصة Spotly المتخصصة في تأجير المساحات التجارية قصيرة الأجل،
              الأكشاك، المتاجر المؤقتة، وأجنحة المعارض في أفضل المواقع الحيوية
              بمصر مع إجراءات حجز واضحة ودفع آمن عبر إنستاباي.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary-50 text-primary text-xs font-bold">
              <ShieldCheck size={15} />
              <span>دفع موثق عبر التحويل الفوري InstaPay</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold text-neutral">روابط سريعة</h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-xs sm:text-sm font-semibold text-neutral-500 hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold text-neutral">
              السياسات والدعم
            </h3>
            <ul className="space-y-2.5">
              {LEGAL_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-xs sm:text-sm font-semibold text-neutral-500 hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-2 space-y-2 text-xs font-medium text-neutral-500">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-primary shrink-0" />
                <span>القاهرة، جمهورية مصر العربية</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-primary shrink-0" />
                <span dir="ltr">support@spotly.eg</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-primary shrink-0" />
                <span dir="ltr">+20 100 000 0000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-neutral-500">
          <p>© {new Date().getFullYear()} Spotly. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4">
            <Link
              to="/usage-policy"
              className="hover:text-primary transition-colors"
            >
              سياسة الاستخدام
            </Link>
            <Link to="/terms" className="hover:text-primary transition-colors">
              الشروط والأحكام
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

