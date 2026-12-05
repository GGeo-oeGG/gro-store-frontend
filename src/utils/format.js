export const formatPrice = (value) => {
  if (value === null || value === undefined) return '0,00 ₽'
  try {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(Number(value))
  } catch {
    return `${value} ₽`
  }
}

export const resolveImageUrl = (image) => {
  if (!image) return null
  if (typeof image === 'string') {
    if (image.startsWith('http')) return image
    const base = import.meta.env.VITE_API_URL
    return `${base}${image}`
  }
  return null
}