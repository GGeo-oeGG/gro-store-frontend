import { Link } from 'react-router-dom'
import { resolveImageUrl } from '../utils/format'
import { useAuthStore } from '../stores/authStore'
import { useCartStore } from '../stores/cartStore'

function ProductCard({ product }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const addToCart = useCartStore((state) => state.addToCart)

  const imageSrc = product.images?.[0]?.image || product.image

  const handleAddToCart = (event) => {
    event.preventDefault()
    event.stopPropagation()
    addToCart(product.id)
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="group bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="aspect-square overflow-hidden bg-gray-100">
        {imageSrc ? (
          <img
            src={resolveImageUrl(imageSrc)}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            Нет изображения
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-bold text-indigo-600">
            {new Intl.NumberFormat('ru-RU', {
              style: 'currency',
              currency: 'RUB',
              minimumFractionDigits: 0,
            }).format(Number(product.price))}
          </span>
          <button
            type="button"
            disabled={!isAuthenticated}
            title={isAuthenticated ? 'Добавить в корзину' : 'Войдите, чтобы добавить в корзину'}
            onClick={handleAddToCart}
            className="px-3 py-1.5 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            В корзину
          </button>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard