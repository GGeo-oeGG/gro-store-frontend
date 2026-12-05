import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="text-center py-24">
      <h1 className="text-6xl font-bold text-gray-300">404</h1>
      <p className="text-lg text-gray-600 mt-4">Страница не найдена</p>
      <Link
        to="/"
        className="inline-block mt-8 px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors"
      >
        Вернуться в каталог
      </Link>
    </div>
  )
}

export default NotFoundPage