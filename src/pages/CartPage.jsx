import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'
import { formatPrice } from '../utils/format'
import { useCartStore } from '../stores/cartStore'

function CartPage() {
  const { items, totalItems, totalPrice, loading, error, fetchCart, updateItem, removeItem, clearCart } =
    useCartStore()

  useEffect(() => {
    fetchCart()
  }, [fetchCart])

  if (loading && items.length === 0) {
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

  if (items.length === 0) {
    return (
      <div className="text-center py-24">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Корзина пуста</h1>
        <p className="text-gray-500 mb-8">Добавьте товары из каталога.</p>
        <Link
          to="/"
          className="inline-block px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors"
        >
          Перейти в каталог
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Корзина
        <span className="text-base font-normal text-gray-500 ml-3">
          {totalItems} {pluralize(totalItems)}
        </span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={updateItem}
              onRemove={removeItem}
            />
          ))}

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={clearCart}
              className="px-4 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              Очистить корзину
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 h-fit">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Итого</h2>
          <div className="flex justify-between mb-2 text-sm">
            <span className="text-gray-600">Товары</span>
            <span className="text-gray-900 font-medium">{totalItems}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Сумма</span>
            <span className="text-gray-900 font-medium">
              {formatPrice(totalPrice)}
            </span>
          </div>
          <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between">
            <span className="text-base font-semibold text-gray-900">
              К оплате
            </span>
            <span className="text-xl font-bold text-indigo-600">
              {formatPrice(totalPrice)}
            </span>
          </div>
          <button
            type="button"
            className="w-full mt-6 px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:bg-gray-300 transition-colors"
            disabled={items.length === 0}
          >
            Оформить заказ
          </button>
        </div>
      </div>
    </div>
  )
}

function pluralize(n) {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return 'товар'
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'товара'
  return 'товаров'
}

export default CartPage