import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import ProductCard from '../../shared components/ProductCard'
import productImg from '../../assets/product.png'
import {
  fetchFeaturedSpaces,
  selectFeaturedSpaces,
  selectFeaturedSpacesLoading,
} from '../../data/spaces'

const ITEMS_PER_VIEW = 4

export default function RecommednedSec() {
  const dispatch = useDispatch()
  const spaces = useSelector(selectFeaturedSpaces)
  const loading = useSelector(selectFeaturedSpacesLoading)
  const [startIndex, setStartIndex] = useState(0)

  useEffect(() => {
    dispatch(fetchFeaturedSpaces({ page: 1, limit: 10 }))
  }, [dispatch])

  const maxStart = Math.max(0, spaces.length - ITEMS_PER_VIEW)
  const safeStart = Math.min(startIndex, maxStart)

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1))
  }

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1))
  }

  const visibleSpaces = spaces.slice(safeStart, safeStart + ITEMS_PER_VIEW)

  return (
    <section className="w-full py-12 sm:py-16 px-4 sm:px-6 bg-page/60">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="block text-xs sm:text-sm font-bold text-primary mb-1">
              المساحات المميزة
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral">
              اختر من أفضل المساحات المتاحة الآن
            </h2>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              disabled={spaces.length <= ITEMS_PER_VIEW}
              aria-label="السابق"
              className="w-10 h-10 rounded-full bg-white border border-neutral-200 text-neutral flex items-center justify-center shadow-xs hover:border-primary hover:text-primary disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={spaces.length <= ITEMS_PER_VIEW}
              aria-label="التالي"
              className="w-10 h-10 rounded-full bg-linear-to-br from-primary to-tertiary text-white flex items-center justify-center shadow-[0_4px_12px_rgba(108,99,255,0.28)] hover:scale-105 active:scale-95 disabled:opacity-45 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <ArrowLeft size={18} />
            </button>
          </div>
        </div>

        {/* Spaces Grid */}
        {loading && spaces.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: ITEMS_PER_VIEW }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-xs animate-pulse"
              >
                <div className="h-48 bg-neutral-100" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-24 rounded bg-neutral-100" />
                  <div className="h-4 w-3/4 rounded bg-neutral-100" />
                  <div className="h-3 w-16 rounded bg-neutral-100" />
                </div>
              </div>
            ))}
          </div>
        ) : spaces.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-neutral-100 shadow-xs text-sm font-semibold text-neutral-500">
            لا توجد مساحات مميزة متاحة حالياً.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleSpaces.map((space) => (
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
                  badge: 'متاح فوراً',
                  image: space.coverImage || productImg,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
