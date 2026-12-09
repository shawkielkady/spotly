import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Info,
  Loader2,
  Lock,
  Mail,
  Phone,
  User,
} from 'lucide-react'
import {
  clearAuthError,
  registerUser,
  selectAuthError,
  selectAuthLoading,
} from '../../data/auth'

export default function RegisterForm() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(selectAuthLoading)
  const authError = useSelector(selectAuthError)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [agreedTerms, setAgreedTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [localError, setLocalError] = useState('')

  useEffect(() => {
    return () => {
      dispatch(clearAuthError())
    }
  }, [dispatch])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLocalError('')
    dispatch(clearAuthError())

    if (password.length < 8) {
      setLocalError('كلمة المرور يجب أن لا تقل عن 8 أحرف.')
      return
    }

    if (password !== passwordConfirmation) {
      setLocalError('كلمة المرور وتأكيد كلمة المرور غير متطابقتين.')
      return
    }

    if (!agreedTerms) {
      setLocalError('يجب الموافقة على الشروط والأحكام وسياسة الخصوصية.')
      return
    }

    try {
      await dispatch(
        registerUser({
          fullName,
          email,
          phone,
          password,
          passwordConfirmation,
          agreedTerms,
        })
      ).unwrap()

      navigate('/login', {
        replace: true,
        state: {
          registeredMessage: 'تم إنشاء حسابك بنجاح، يمكنك تسجيل الدخول الآن.',
        },
      })
    } catch {
      // Error is handled in authSlice state
    }
  }

  const displayedError = localError || authError

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {/* Error Alert */}
      {displayedError && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200/70 flex items-center gap-2 text-xs font-bold text-danger">
          <AlertCircle size={16} className="shrink-0" />
          <span>{displayedError}</span>
        </div>
      )}

      {/* Full Name */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-neutral">
          الاسم بالكامل
        </label>
        <div className="relative flex items-center">
          <User
            size={17}
            className="absolute start-3.5 text-neutral-400 pointer-events-none"
          />
          <input
            type="text"
            required
            minLength={2}
            maxLength={100}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="محمد أحمد"
            className="w-full h-11 ps-10 pe-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15 transition-all"
          />
        </div>
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-neutral">
          البريد الإلكتروني
        </label>
        <div className="relative flex items-center">
          <Mail
            size={17}
            className="absolute start-3.5 text-neutral-400 pointer-events-none"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            dir="ltr"
            className="w-full h-11 ps-10 pe-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral text-right outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15 transition-all"
          />
        </div>
      </div>

      {/* Phone */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-neutral">
          رقم الهاتف
        </label>
        <div className="relative flex items-center">
          <Phone
            size={17}
            className="absolute start-3.5 text-neutral-400 pointer-events-none"
          />
          <input
            type="tel"
            required
            minLength={10}
            maxLength={20}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01012345678"
            dir="ltr"
            className="w-full h-11 ps-10 pe-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral text-right outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15 transition-all"
          />
        </div>
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-neutral">
          كلمة المرور
        </label>
        <div className="relative flex items-center">
          <Lock
            size={17}
            className="absolute start-3.5 text-neutral-400 pointer-events-none"
          />
          <input
            type={showPassword ? 'text' : 'password'}
            required
            minLength={8}
            maxLength={64}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            dir="ltr"
            className="w-full h-11 ps-10 pe-10 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral text-right outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15 transition-all"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute end-3.5 text-neutral-400 hover:text-neutral cursor-pointer"
            aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
          >
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
      </div>

      {/* Confirm Password */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-neutral">
          تأكيد كلمة المرور
        </label>
        <div className="relative flex items-center">
          <Lock
            size={17}
            className="absolute start-3.5 text-neutral-400 pointer-events-none"
          />
          <input
            type={showConfirm ? 'text' : 'password'}
            required
            minLength={8}
            maxLength={64}
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            placeholder="••••••••"
            dir="ltr"
            className="w-full h-11 ps-10 pe-10 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral text-right outline-none focus:bg-white focus:border-primary focus:ring-3 focus:ring-primary/15 transition-all"
          />
          <button
            type="button"
            onClick={() => setShowConfirm((prev) => !prev)}
            className="absolute end-3.5 text-neutral-400 hover:text-neutral cursor-pointer"
            aria-label={showConfirm ? 'إخفاء تأكيد كلمة المرور' : 'إظهار تأكيد كلمة المرور'}
          >
            {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
      </div>

      {/* Account Info Note */}
      <div className="rounded-xl bg-primary-50/75 border border-primary/15 p-3 flex items-start gap-2 text-xs font-medium text-neutral-600 leading-relaxed">
        <Info size={16} className="text-primary shrink-0 mt-0.5" />
        <span>
          الحسابات العامة مخصصة للعملاء لتصفح وحجز المساحات التجارية بكل سهولة.
        </span>
      </div>

      {/* Terms Checkbox */}
      <label className="flex items-center gap-2 text-xs font-semibold text-neutral-600 cursor-pointer pt-1">
        <input
          type="checkbox"
          checked={agreedTerms}
          onChange={(e) => setAgreedTerms(e.target.checked)}
          className="w-4 h-4 rounded accent-primary cursor-pointer shrink-0"
        />
        <span>أوافق على الشروط والأحكام وسياسة الخصوصية</span>
      </label>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full h-12 rounded-xl bg-linear-to-br from-primary to-tertiary text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(108,99,255,0.28)] hover:shadow-[0_8px_20px_rgba(108,99,255,0.36)] active:scale-98 disabled:opacity-70 disabled:cursor-not-allowed transition-all cursor-pointer"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            <span>جاري إنشاء الحساب...</span>
          </>
        ) : (
          <>
            <span>إنشاء حساب جديد</span>
            <ArrowLeft size={18} />
          </>
        )}
      </button>

      {/* Login Redirect */}
      <p className="text-xs font-semibold text-neutral-500 text-center pt-1">
        لديك حساب بالفعل؟{' '}
        <Link to="/login" className="text-primary font-bold hover:underline">
          تسجيل الدخول
        </Link>
      </p>
    </form>
  )
}
