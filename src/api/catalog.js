import { api } from './axios'

export const categoriesApi = {
  getCategories: (params) => api.get('/store/category/list/', { params }),
  getCategory: (id) => api.get(`/store/category/info/${id}/`),
  createCategory: (data) => api.post('/store/category/create/', data),
  updateCategory: (id, data) => api.put(`/store/category/update/${id}/`, data),
  deleteCategory: (id) => api.delete(`/store/category/delete/${id}/`),
}

export const productsApi = {
  getProducts: (params) => api.get('/store/product/list/', { params }),
  getProduct: (id) => api.get(`/store/product/info/${id}/`),
  createProduct: (data) => api.post('/store/product/create/', data),
  updateProduct: (id, data) => api.put(`/store/product/update/${id}/`, data),
  deleteProduct: (id) => api.delete(`/store/product/delete/${id}/`),
}

export const subcategoriesApi = {
  getSubcategories: (params) => api.get('/store/sub_category/list/', { params }),
  getSubcategory: (id) => api.get(`/store/sub_category/info/${id}/`),
}