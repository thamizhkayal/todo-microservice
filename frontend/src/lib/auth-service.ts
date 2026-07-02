import { axiosInstance, setCookie, deleteCookie, getCookie } from './axios-instance'

export interface User {
  id: string
  email: string
  name?: string
  role?: string
}

export interface AuthResponse {
  token: string
  user: User
}

export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await axiosInstance.post('/api/v1/auth/login', {
      email,
      password,
    })
    const { token, user } = response.data
    
    // Store token and user in cookies
    setCookie('authToken', token, 7)
    setCookie('user', JSON.stringify(user), 7)
    
    return { token, user }
  },

  logout: () => {
    deleteCookie('authToken')
    deleteCookie('user')
  },

  getUser: (): User | null => {
    if (typeof document === 'undefined') return null
    const user = getCookie('user')
    return user ? JSON.parse(user) : null
  },

  getToken: (): string | null => {
    if (typeof document === 'undefined') return null
    return getCookie('authToken')
  },

  isAuthenticated: (): boolean => {
    if (typeof document === 'undefined') return false
    return !!getCookie('authToken')
  },

  refreshUser: (): User | null => {
    return authService.getUser()
  },
}
