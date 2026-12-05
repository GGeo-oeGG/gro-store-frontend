import { useEffect } from 'react'
import CategoryCard from '../components/CategoryCard'
import { useCatalogStore } from '../stores/catalogStore'

function CatalogPage() {
  const { categories, loading, error, fetchCategories } = useCatalogStore()

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  if (loading && categories.length === 0) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-24">
        <p className="text-red-600">{error}</p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Каталог</h1>
      {categories.length === 0 ? (
        <p className="text-gray-500">Категории пока не добавлены.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      )}
    </div>
  )
}

export default CatalogPage