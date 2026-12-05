import { Link } from 'react-router-dom'
import { resolveImageUrl } from '../utils/format'

function CategoryCard({ category }) {
  const subCount = category.sub_categories?.length ?? 0

  return (
    <Link
      to={`/category/${category.id}`}
      className="group block bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="aspect-[4/3] overflow-hidden bg-gray-100">
        {category.image ? (
          <img
            src={resolveImageUrl(category.image)}
            alt={category.name}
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
        <h3 className="text-base font-semibold text-gray-900">{category.name}</h3>
        <p className="text-sm text-gray-500 mt-1">
          {subCount > 0 ? `${subCount} подкатегорий` : 'Нет подкатегорий'}
        </p>
      </div>
    </Link>
  )
}

export default CategoryCard