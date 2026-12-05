import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ImageGallery from '../components/ImageGallery'
import { formatPrice } from '../utils/format'
import { useAuthStore } from '../stores/authStore'
import { useCartStore } from '../stores/cartStore'
import { useCatalogStore } from '../stores/catalogStore'

function ProductContent({ product }) {
  const { isAuthenticated } = useAuthStore()
  const { addToCart } = useCartStore()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [addError, setAddError] = useState(null)

  const handleAddToCart = async () => {
    setAddError(null)
    const result = await addToCart(product.id, quantity)
    if (result?.success) {
      setAdded(true)
      setTimeout(() => setAdded(false), 2000)
    } else {
      setAddError(result?.error || 'Не удалось добавить в корзину')
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <ImageGallery images={product.images} mainImage={product.image} />

      <div>
        <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
        <p className="text-3xl font-bold text-indigo-600 mt-4">
          {formatPrice(product.price)}
        </p>

        <div className="mt-8 flex items-center gap-4">
          <div className="flex items-center gap-3 border border-gray-300 rounded-lg px-2 py-1">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
            >
              −
            </button>
            <span className="text-sm font-medium w-8 text-center">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
            >
              +
            </button>
          </div>

          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleAddToCart}
              className="px-6 py-2.5 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
            >
              {added ? 'Добавлено ✓' : 'Добавить в корзину'}
            </button>
          ) : (
            <Link
              to="/login"
              className="px-6 py-2.5 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
            >
              Войти, чтобы купить
            </Link>
          )}
        </div>

        {addError && <p className="text-sm text-red-600 mt-3">{addError}</p>}
      </div>
    </div>
  )
}

function ProductPage() {
  const { id } = useParams()
  const { product, loading, error, fetchProduct } = useCatalogStore()

  useEffect(() => {
    fetchProduct(id)
  }, [id, fetchProduct])

  if (error) {
    return (
      <div className="text-center py-24">
        <p className="text-red-600">{error}</p>
      </div>
    )
  }

  if (loading || !product) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600" />
      </div>
    )
  }

  return (
    <div>
      <nav className="text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-indigo-600">
          Каталог
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700">{product.name}</span>
      </nav>

      <ProductContent key={product.id} product={product} />
    </div>
  )
}

export default ProductPage