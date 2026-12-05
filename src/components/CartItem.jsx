import { formatPrice } from '../utils/format'

function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-200 last:border-b-0">
      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 shrink-0 flex items-center justify-center text-gray-300">
        Нет фото
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
        <p className="text-sm text-gray-500 mt-0.5">
          Цена: {formatPrice(item.price)}
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          disabled={item.quantity <= 1}
          className="w-8 h-8 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-40 transition-colors"
        >
          −
        </button>
        <span className="text-sm font-medium min-w-6 text-center">
          {item.quantity}
        </span>
        <button
          type="button"
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="w-8 h-8 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors"
        >
          +
        </button>
      </div>

      <div className="text-right shrink-0 w-28">
        <p className="text-sm font-semibold text-gray-900">
          {formatPrice(item.total_price)}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onRemove(item.id)}
        className="shrink-0 px-3 py-1.5 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
      >
        Удалить
      </button>
    </div>
  )
}

export default CartItem