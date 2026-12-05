import { create } from 'zustand'
import { categoriesApi, productsApi, subcategoriesApi } from '../api/catalog'

export const useCatalogStore = create((set) => ({
  categories: [],
  category: null,
  products: [],
  product: null,
  subcategories: [],
  loading: false,
  error: null,

  fetchCategories: async () => {
    set({ loading: true, error: null })
    try {
      const { data } = await categoriesApi.getCategories({ page_size: 100 })
      set({ categories: data.results ?? data, loading: false })
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.detail || 'Не удалось загрузить категории',
      })
    }
  },

  fetchCategory: async (id) => {
    set({ loading: true, error: null, category: null })
    try {
      const { data } = await categoriesApi.getCategory(id)
      set({ category: data, loading: false })
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.detail || 'Не удалось загрузить категорию',
      })
    }
  },

  fetchProducts: async (params) => {
    set({ loading: true, error: null })
    try {
      const { data } = await productsApi.getProducts(params)
      set({ products: data.results ?? data, loading: false })
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.detail || 'Не удалось загрузить товары',
      })
    }
  },

  fetchProduct: async (id) => {
    set({ loading: true, error: null, product: null })
    try {
      const { data } = await productsApi.getProduct(id)
      set({ product: data, loading: false })
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.detail || 'Не удалось загрузить товар',
      })
    }
  },

  fetchSubcategory: async (id) => {
    set({ loading: true, error: null })
    try {
      const { data } = await subcategoriesApi.getSubcategory(id)
      set({ subcategories: [data], loading: false })
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.detail || 'Не удалось загрузить подкатегорию',
      })
    }
  },

  clearProduct: () => set({ product: null }),
}))