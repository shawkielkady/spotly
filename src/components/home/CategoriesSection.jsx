import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  ArrowLeft,
  Building2,
  LayoutGrid,
  PartyPopper,
  Store,
  Tag,
} from 'lucide-react'
import {
  selectCategories,
  selectCategoriesLoading,
} from '../../data/categories'

const ICON_MAP = {
  Store,
  Tag,
  LayoutGrid,
  Building2,
  PartyPopper,
}

export default function CategoriesSection() {
  const categories = useSelector(selectCategories)
  const loading = useSelector(selectCategoriesLoading)

  return (
    <section className="w-full py-12 sm:py-16 px-4 sm:px-6 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="block text-xs sm:text-sm font-bold text-primary mb-1">
              التصنيفات
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral">
              استكشف حسب نوع المساحة
            </h2>
          </div>

          <Link
            to="/spaces"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-tertiary transition-colors shrink-0"
          >
            <span>عرض الكل</span>
            <ArrowLeft size={16} />
          </Link>
        </div>

        {/* Categories Grid */}
        {loading && categories.length === 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-xs flex flex-col items-center animate-pulse"
              >
                <div className="w-14 h-14 rounded-full bg-neutral-100 mb-4" />
                <div className="h-4 w-24 rounded bg-neutral-100 mb-2" />
                <div className="h-3 w-32 rounded bg-neutral-100" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {categories.map((category, index) => {
              const Icon = ICON_MAP[category.icon] || Store
              const circleClass =
                index % 2 === 1
                  ? 'bg-secondary-200/80 text-secondary-800'
                  : 'bg-primary-100 text-tertiary'

              return (
                <Link
                  key={category.id}
                  to={`/spaces?category=${encodeURIComponent(category.id)}`}
                  className="group bg-white rounded-2xl p-6 border border-neutral-100 shadow-xs flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-primary/25"
                >
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105 ${circleClass}`}
                  >
                    <Icon size={24} />
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-neutral mb-1">
                    {category.name}
                  </h3>

                  {category.description && (
                    <p className="text-xs sm:text-sm font-medium text-neutral-500 line-clamp-2">
                      {category.description}
                    </p>
                  )}
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
