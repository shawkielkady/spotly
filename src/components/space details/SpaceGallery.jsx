import { useState } from 'react'
import { Check, Heart, LayoutGrid, MapPin, Ruler, Share2, Star, X } from 'lucide-react'
import productImg from '../../assets/product.png'

export default function SpaceGallery({
  space,
  isFavorited = false,
  favoriteLoading = false,
  copiedShare = false,
  onToggleFavorite,
  onShare,
}) {
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false)

  const images =
    space.images?.length > 0
      ? space.images
      : [{ id: 1, url: space.coverImage || productImg, label: 'الواجهة الرئيسية' }]

  const mainImage = images[0]?.url || productImg

  return (
    <section className="mb-8">
      {/* Title & Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral mb-2">
            {space.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium text-neutral-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-primary" />
              <span>
                {space.cityName || '—'}
                {space.districtName ? `، ${space.districtName}` : ''}
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <Ruler size={15} className="text-primary" />
              <span>{space.area} متر مربع</span>
            </span>

            <span className="inline-flex items-center gap-1.5 font-bold text-neutral">
              <Star size={15} className="text-amber-400 fill-amber-400" />
              <span>{space.rating || '—'}</span>
              <span className="font-medium text-neutral-500">
                ({space.reviewsCount} تقييم)
              </span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-neutral-200 text-xs sm:text-sm font-bold text-neutral hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            {copiedShare ? (
              <>
                <Check size={15} className="text-secondary" />
                <span>تم النسخ</span>
              </>
            ) : (
              <>
                <Share2 size={15} />
                <span>مشاركة</span>
              </>
            )}
          </button>

          <button
            type="button"
            disabled={favoriteLoading}
            onClick={onToggleFavorite}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border text-xs sm:text-sm font-bold transition-colors cursor-pointer disabled:opacity-60 ${
              isFavorited
                ? 'border-danger text-danger bg-red-50/40'
                : 'border-neutral-200 text-neutral hover:border-danger hover:text-danger'
            }`}
          >
            <Heart size={15} className={isFavorited ? 'fill-danger' : ''} />
            <span>{isFavorited ? 'محفوظة' : 'حفظ'}</span>
          </button>
        </div>
      </div>

      {/* Bento Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-3 h-auto md:h-[380px]">
        <div className="relative md:col-span-2 md:row-span-2 rounded-2xl overflow-hidden bg-neutral-100 h-64 md:h-full">
          <img
            src={mainImage}
            alt={space.title}
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-3 start-3 bg-white/90 backdrop-blur-xs text-neutral text-xs font-bold px-3 py-1 rounded-lg shadow-xs">
            الواجهة الرئيسية
          </span>
        </div>

        {[1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="rounded-2xl overflow-hidden bg-neutral-100 h-40 md:h-full"
          >
            <img
              src={images[idx]?.url || mainImage}
              alt={`${space.title} - ${idx + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={() => setIsGalleryModalOpen(true)}
          className="relative rounded-2xl overflow-hidden bg-neutral-100 h-40 md:h-full group cursor-pointer text-start"
        >
          <img
            src={images[4]?.url || mainImage}
            alt="عرض جميع الصور"
            className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-neutral/40 flex flex-col items-center justify-center gap-1.5 text-white">
            <LayoutGrid size={22} />
            <span className="text-xs sm:text-sm font-bold">
              عرض جميع الصور ({images.length})
            </span>
          </div>
        </button>
      </div>

      {/* Full Gallery Modal */}
      {isGalleryModalOpen && (
        <div
          className="fixed inset-0 z-120 bg-neutral/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsGalleryModalOpen(false)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
              <span className="text-sm font-extrabold text-neutral">
                صور {space.title} ({images.length})
              </span>
              <button
                type="button"
                onClick={() => setIsGalleryModalOpen(false)}
                className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
              {images.map((img, i) => (
                <img
                  key={img.id || i}
                  src={img.url}
                  alt={img.label || `صورة ${i + 1}`}
                  className="w-full h-60 object-cover rounded-xl bg-neutral-100"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
