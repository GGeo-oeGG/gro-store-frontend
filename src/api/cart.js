import { api } from './axios'

export const cartApi = {
  getCart: () => api.get('/store/cart/info/'),
  addItem: (productId, quantity = 1) =>
    api.post('/store/cart/add/', { product: productId, quantity }),
  updateItem: (itemId, quantity) =>
    api.put(`/store/cart/update/${itemId}/`, { quantity }),
  removeItem: (itemId) => api.delete(`/store/cart/remove/${itemId}/`),
  clearCart: () => api.delete('/store/cart/clear/'),
}