import { ArrowDown, ArrowUp, Star, Trash2, Upload } from 'lucide-react'

export default function ImageUploaderPreview({ images = [], onChange }) {
  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files || [])
    if (selectedFiles.length === 0) return

    const remainingSlots = Math.max(0, 10 - images.length)
    const newEntries = selectedFiles.slice(0, remainingSlots).map((file, idx) => ({
      id: `${Date.now()}-${idx}`,
      url: URL.createObjectURL(file),
      label: file.name,
      file,
      order: images.length + idx + 1,
      isCover: images.length === 0 && idx === 0,
    }))

    onChange?.([...images, ...newEntries])
    e.target.value = ''
  }

  const handleSetCover = (id) => {
    onChange?.(
      images.map((img) => ({
        ...img,
        isCover: img.id === id,
      }))
    )
  }

  const handleMove = (index, direction) => {
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= images.length) return
    const next = [...images]
    const [moved] = next.splice(index, 1)
    next.splice(targetIndex, 0, moved)
    onChange?.(next.map((img, i) => ({ ...img, order: i + 1 })))
  }

  const handleRemove = (id) => {
    const remaining = images.filter((img) => img.id !== id)
    if (remaining.length > 0 && !remaining.some((img) => img.isCover)) {
      remaining[0] = { ...remaining[0], isCover: true }
    }
    onChange?.(remaining)
  }

  return (
    <div className="space-y-4">
      <label className="block rounded-xl border-2 border-dashed border-neutral-200 bg-neutral-50/70 p-6 text-center cursor-pointer hover:border-primary hover:bg-primary-50/30 transition-colors">
        <div className="w-10 h-10 rounded-full bg-primary-100 text-primary flex items-center justify-center mx-auto mb-2">
          <Upload size={18} />
        </div>
        <span className="block text-xs sm:text-sm font-bold text-neutral">
          اضغط لاختيار صور المساحة (حتى 10 صور)
        </span>
        <span className="block text-[11px] font-medium text-neutral-500 mt-0.5">
          JPEG, PNG, WEBP — الحد الأقصى 5 ميجابايت للصورة
        </span>
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileSelect}
          className="hidden"
        />
      </label>

      {images.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {images.map((img, index) => (
            <div
              key={img.id}
              className={`rounded-xl overflow-hidden border bg-white ${
                img.isCover
                  ? 'border-primary ring-2 ring-primary/15'
                  : 'border-neutral-200'
              }`}
            >
              <div className="relative h-32 bg-neutral-100">
                <img
                  src={img.url}
                  alt={img.label || `صورة ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {img.isCover && (
                  <span className="absolute top-2 start-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    صورة الغلاف
                  </span>
                )}
                <span className="absolute bottom-2 end-2 bg-neutral/75 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                  #{index + 1}
                </span>
              </div>

              <div className="p-2.5 flex items-center justify-between gap-1">
                <button
                  type="button"
                  onClick={() => handleSetCover(img.id)}
                  className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-lg cursor-pointer transition-colors ${
                    img.isCover
                      ? 'bg-primary-50 text-primary'
                      : 'text-neutral-600 hover:bg-neutral-100'
                  }`}
                >
                  <Star size={12} className={img.isCover ? 'fill-primary' : ''} />
                  <span>غلاف</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleMove(index, -1)}
                    disabled={index === 0}
                    title="تقديم"
                    className="p-1 rounded-md text-neutral-500 hover:bg-neutral-100 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(index, 1)}
                    disabled={index === images.length - 1}
                    title="تأخير"
                    className="p-1 rounded-md text-neutral-500 hover:bg-neutral-100 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemove(img.id)}
                    title="حذف"
                    className="p-1 rounded-md text-danger hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
