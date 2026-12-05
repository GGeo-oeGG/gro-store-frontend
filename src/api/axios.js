import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

api.interceptors.request.use((config) => {
  const access = localStorage.getItem('access_token')
  if (access) {
    config.headers.Authorization = `Bearer ${access}`
  }
  return config
})

let isRefreshing = false
let waitingQueue = []

const refreshAccessToken = async () => {
  const refresh = localStorage.getItem('refresh_token')
  if (!refresh) throw new Error('No refresh token')

  try {
    const { data } = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/token/refresh/`,
      { refresh },
    )
    localStorage.setItem('access_token', data.access)
    return data.access
  } catch (error) {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
    window.location.href = '/login'
    throw error
  }
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (
      error.response?.status === 401 &&
      !originalRequest?._retry &&
      !originalRequest?.url?.includes('/api/token/')
    ) {
      originalRequest._retry = true

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          waitingQueue.push({ resolve, reject })
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`
          return api(originalRequest)
        })
      }

      isRefreshing = true
      try {
        const newAccessToken = await refreshAccessToken()
        waitingQueue.forEach(({ resolve }) => resolve(newAccessToken))
        waitingQueue = []
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
        return api(originalRequest)
      } catch (refreshError) {
        waitingQueue.forEach(({ reject }) => reject(refreshError))
        waitingQueue = []
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  },
)

const login = async (email, password) => {
  const { data } = await axios.post(
    `${import.meta.env.VITE_API_URL}/api/token/`,
    { email, password },
  )
  localStorage.setItem('access_token', data.access)
  localStorage.setItem('refresh_token', data.refresh)
  return data
}

const logout = () => {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
}

export { api, login, logout }
export default api