import { AlertCircle, Inbox, Loader2 } from 'lucide-react'
import ProductCard from '../../shared components/ProductCard'
import Pagination from '../../shared components/ui/Pagination'
import productImg from '../../assets/product.png'

export default function SpacesGrid({
  spaces = [],
  pagination = null,
  loading = false,
  error = null,
  page = 1,
  onPageChange,
}) {
  if (error) {
    return (
      <div className="p-4 rounded-2xl bg-red-50 border border-red-200/70 flex items-center gap-2 text-xs sm:text-sm font-bold text-danger">
        <AlertCircle size={18} className="shrink-0" />
        <span>{error}</span>
      </div>
    )
  }

  if (loading && spaces.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs p-16 flex flex-col items-center justify-center gap-3 text-neutral-500">
        <Loader2 size={28} className="animate-spin text-primary" />
        <span className="text-sm font-bold">جاري تحميل المساحات التجارية...</span>
      </div>
    )
  }

  if (spaces.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs p-16 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-neutral-400 flex items-center justify-center mb-3">
          <Inbox size={24} />
        </div>
        <h3 className="text-base font-extrabold text-neutral mb-1">
          لا توجد مساحات مطابقة
        </h3>
        <p className="text-xs sm:text-sm font-medium text-neutral-500">
          جرب تعديل الفلاتر أو إعادة تعيينها لعرض المساحات المتاحة.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {spaces.map((space) => (
          <ProductCard
            key={space.id}
            space={{
              id: space.id,
              title: space.title,
              location: `${space.cityName || ''}${
                space.districtName ? `، ${space.districtName}` : ''
              }`,
              area: `${space.area} م²`,
              price: space.pricePerDay.toLocaleString(),
              period: 'يوم',
              badge: space.isFeatured ? 'مميزة' : 'متاح الآن',
              image: space.coverImage || productImg,
            }}
          />
        ))}
      </div>

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={pagination.currentPage || page}
          totalPages={pagination.totalPages}
          totalLabel={`عرض ${spaces.length} من أصل ${pagination.totalItems ?? spaces.length} مساحات`}
          onPageChange={onPageChange}
        />
      )}
    </div>
  )
}
