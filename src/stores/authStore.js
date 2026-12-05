import { create } from 'zustand'
import { authApi } from '../api/auth'

const getStoredUser = () => {
  try {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  } catch {
    localStorage.removeItem('user')
    return null
  }
}

export const useAuthStore = create((set) => ({
  user: getStoredUser(),
  isAuthenticated: !!localStorage.getItem('access_token'),
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null })
    try {
      await authApi.login(email, password)
      const profileResponse = await authApi.getProfile()
      const user = profileResponse.data
      localStorage.setItem('user', JSON.stringify(user))
      set({ user, isAuthenticated: true, loading: false })
      return { success: true }
    } catch (error) {
      authApi.logout()
      localStorage.removeItem('user')
      set({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: error.response?.data?.detail || 'Не удалось войти',
      })
      return { success: false, error: error.response?.data?.detail || 'Не удалось войти' }
    }
  },

  register: async (data) => {
    set({ loading: true, error: null })
    try {
      await authApi.register(data)
      set({ loading: false })
      return { success: true }
    } catch (error) {
      let message = 'Не удалось зарегистрироваться'
      const responseData = error.response?.data
      if (responseData && typeof responseData === 'object') {
        message = Object.values(responseData).flat().join(' ')
      }
      set({ loading: false, error: message })
      return { success: false, error: message }
    }
  },

  logout: () => {
    authApi.logout()
    localStorage.removeItem('user')
    set({ user: null, isAuthenticated: false, error: null })
  },
}))