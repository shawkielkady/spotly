import { useState } from 'react'

export default function ImageGallery({ images = [] }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const activeImage = images[selectedIndex] || images[0]

  if (!activeImage) return null

  return (
    <div className="space-y-3">
      <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-100">
        <img
          src={activeImage.url}
          alt={activeImage.label || 'صورة المساحة'}
          className="w-full h-full object-cover"
        />
        {activeImage.isCover && (
          <span className="absolute top-3 start-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-xs">
            صورة الغلاف
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
          {images.map((img, idx) => (
            <button
              key={img.id || idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                idx === selectedIndex
                  ? 'border-primary ring-2 ring-primary/20'
                  : 'border-transparent opacity-75 hover:opacity-100'
              }`}
            >
              <img
                src={img.url}
                alt={img.label || `صورة ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

