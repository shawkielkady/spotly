import { Menu } from 'lucide-react'
import SearchInput from './ui/SearchInput'

export default function AdminTopbar({ onOpenSidebar }) {
  return (
    <header className="sticky top-0 z-20 bg-white border-b border-neutral-100 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 flex-1">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="فتح قائمة الإدارة"
          className="lg:hidden w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral flex items-center justify-center hover:bg-primary-50 hover:text-primary cursor-pointer shrink-0"
        >
          <Menu size={20} />
        </button>

        <SearchInput
          placeholder="بحث سريع في لوحة الإدارة..."
          className="hidden sm:flex w-full max-w-xs"
        />
      </div>

      {/* Admin Profile (No Notifications) */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="w-9 h-9 rounded-full bg-primary text-white text-xs font-extrabold flex items-center justify-center">
          أ ع
        </div>
        <div className="text-right">
          <span className="block text-xs font-extrabold text-neutral leading-tight">
            أحمد علي
          </span>
          <span className="block text-[11px] font-medium text-neutral-500">
            مدير المنصة
          </span>
        </div>
      </div>
    </header>
  )
}
