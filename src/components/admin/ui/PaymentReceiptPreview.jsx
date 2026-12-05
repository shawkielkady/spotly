import { useState } from 'react'
import { Maximize2, X } from 'lucide-react'

export default function PaymentReceiptPreview({ image, alt = 'إيصال تحويل إنستاباي' }) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  return (
    <>
      <div className="relative rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-50 group">
        <img
          src={image}
          alt={alt}
          className="w-full h-64 object-cover"
        />
        <button
          type="button"
          onClick={() => setIsFullscreen(true)}
          className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neutral/85 text-white text-xs font-bold backdrop-blur-xs hover:bg-neutral transition-colors cursor-pointer"
        >
          <Maximize2 size={14} />
          <span>عرض الإيصال بالحجم الكامل</span>
        </button>
      </div>

      {isFullscreen && (
        <div
          className="fixed inset-0 z-130 bg-neutral/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsFullscreen(false)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
              <span className="text-sm font-extrabold text-neutral">{alt}</span>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                aria-label="إغلاق المعاينة"
                className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-neutral cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4 bg-neutral-50 flex items-center justify-center">
              <img
                src={image}
                alt={alt}
                className="max-h-[75vh] w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

