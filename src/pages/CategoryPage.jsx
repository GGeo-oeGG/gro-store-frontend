import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { resolveImageUrl } from '../utils/format'
import { useCatalogStore } from '../stores/catalogStore'

function CategoryPage() {
  const { id } = useParams()
  const { category, loading, error, fetchCategory } = useCatalogStore()

  useEffect(() => {
    fetchCategory(id)
  }, [id, fetchCategory])

  if (error) {
    return (
      <div className="text-center py-24">
        <p className="text-red-600">{error}</p>
      </div>
    )
  }

  if (loading || !category) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600" />
      </div>
    )
  }

  const subCategories = category.sub_categories ?? []
  const hasNoProducts = subCategories.every(
    (sub) => !sub.products || sub.products.length === 0,
  )

  return (
    <div>
      <nav className="text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-indigo-600">
          Каталог
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700">{category.name}</span>
      </nav>

      <div className="flex items-start gap-6 mb-8">
        {category.image && (
          <img
            src={resolveImageUrl(category.image)}
            alt={category.name}
            className="w-40 h-40 rounded-lg object-cover"
          />
        )}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{category.name}</h1>
          {subCategories.length > 0 && (
            <p className="text-gray-600 mt-2">
              {subCategories.length} подкатегорий
            </p>
          )}
        </div>
      </div>

      {hasNoProducts ? (
        <p className="text-gray-500">В этой категории пока нет товаров.</p>
      ) : (
        subCategories.map((sub) => {
          if (!sub.products || sub.products.length === 0) return null
          return (
            <section key={sub.id} className="mb-10">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {sub.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sub.products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )
        })
      )}
    </div>
  )
}

export default CategoryPage