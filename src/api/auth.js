import { api, login, logout } from './axios'

const getUserIdFromToken = () => {
  const access = localStorage.getItem('access_token')
  if (!access) return null
  try {
    const payload = JSON.parse(atob(access.split('.')[1]))
    return payload.user_id ?? null
  } catch {
    return null
  }
}

export const authApi = {
  login: (email, password) => login(email, password),
  logout: () => logout(),
  register: (data) => api.post('/users/user/create/', data),
  getProfile: () => {
    const userId = getUserIdFromToken()
    return api.get(`/users/user/detail/${userId}/`)
  },
  getUserId: () => getUserIdFromToken(),
}