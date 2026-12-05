import { create } from 'zustand'
import { cartApi } from '../api/cart'
import { useAuthStore } from './authStore'

export const useCartStore = create((set) => ({
  items: [],
  totalItems: 0,
  totalPrice: 0,
  loading: false,
  error: null,

  fetchCart: async () => {
    set({ loading: true, error: null })
    try {
      const { data } = await cartApi.getCart()
      set({
        items: data.items,
        totalItems: data.total_items,
        totalPrice: data.total_price,
        loading: false,
      })
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.detail || 'Не удалось загрузить корзину',
      })
    }
  },

  addToCart: async (productId, quantity = 1) => {
    if (!useAuthStore.getState().isAuthenticated) {
      return { success: false, error: 'Нужно войти в аккаунт' }
    }
    set({ loading: true, error: null })
    try {
      await cartApi.addItem(productId, quantity)
      await useCartStore.getState().fetchCart()
      return { success: true }
    } catch (error) {
      const message =
        error.response?.data?.detail || 'Не удалось добавить в корзину'
      set({ loading: false, error: message })
      return { success: false, error: message }
    }
  },

  updateItem: async (itemId, quantity) => {
    set({ loading: true, error: null })
    try {
      await cartApi.updateItem(itemId, quantity)
      await useCartStore.getState().fetchCart()
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.detail || 'Не удалось обновить количество',
      })
    }
  },

  removeItem: async (itemId) => {
    set({ loading: true, error: null })
    try {
      await cartApi.removeItem(itemId)
      await useCartStore.getState().fetchCart()
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.detail || 'Не удалось удалить товар',
      })
    }
  },

  clearCart: async () => {
    set({ loading: true, error: null })
    try {
      await cartApi.clearCart()
      set({ items: [], totalItems: 0, totalPrice: 0, loading: false })
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.detail || 'Не удалось очистить корзину',
      })
    }
  },

  reset: () =>
    set({ items: [], totalItems: 0, totalPrice: 0, loading: false, error: null }),
}))