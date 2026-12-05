import { useState } from 'react'
import { resolveImageUrl } from '../utils/format'

function ImageGallery({ images, mainImage }) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square rounded-lg overflow-hidden bg-white border border-gray-200">
        {mainImage ? (
          <img
            src={resolveImageUrl(mainImage)}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            Нет изображения
          </div>
        )}
      </div>
    )
  }

  const activeImage = images[activeIndex]

  return (
    <div>
      <div className="aspect-square rounded-lg overflow-hidden bg-white border border-gray-200">
        {activeImage?.image ? (
          <img
            src={resolveImageUrl(activeImage.image)}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            Нет изображения
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={image.id ?? index}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors shrink-0 ${
                index === activeIndex
                  ? 'border-indigo-600'
                  : 'border-transparent hover:border-gray-300'
              }`}
            >
              {image.image ? (
                <img
                  src={resolveImageUrl(image.image)}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-100" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ImageGallery