import type { UserProfile } from '@/types'
import {
    axiosInstance,
    clearAuthStorage,
    getCookie,
    setCookie,
    storeAccessToken,
} from './axios-instance'

export interface User {
    id: string
    email: string
    name: string
    avatar: string
    role: 'ADMIN' | 'USER'
}

export interface AuthResponse {
    token: string
    user: User
}

export interface RegisterPayload {
    email: string
    password: string
}

function formatDisplayName(email: string) {
    const localPart = email.split('@')[0] || 'User'
    return localPart
        .split(/[._-]/)
        .filter(Boolean)
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ')
}

function buildAvatar(name: string) {
    const letters = name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part.charAt(0).toUpperCase())
        .join('')

    return letters || 'U'
}

function normalizeUser(user: {
    _id?: string
    id?: string
    email: string
    role: 'ADMIN' | 'USER'
}): User {
    const name = formatDisplayName(user.email)

    return {
        id: user._id || user.id || '',
        email: user.email,
        name,
        avatar: buildAvatar(name),
        role: user.role,
    }
}

export const authService = {
    register: async ({ email, password }: RegisterPayload) => {
        await axiosInstance.post('/api/v1/auth/register', {
            email,
            password,
        })
    },

    login: async (email: string, password: string): Promise<AuthResponse> => {
        const response = await axiosInstance.post('/api/v1/auth/login', {
            email,
            password,
        })

        const token = response.data?.token

        if (!token) {
            throw new Error('Login response did not include an access token')
        }

        storeAccessToken(token)
        const user = await authService.fetchProfile()

        return { token, user }
    },

    logout: async () => {
        try {
            await axiosInstance.post('/api/v1/auth/logout')
        } finally {
            clearAuthStorage()
        }
    },

    getUser: (): User | null => {
        if (typeof document === 'undefined') return null
        const user = getCookie('user')

        if (!user) return null

        try {
            return JSON.parse(user) as User
        } catch {
            return null
        }
    },

    getToken: (): string | null => {
        if (typeof document === 'undefined') return null
        return getCookie('authToken')
    },

    isAuthenticated: (): boolean => {
        if (typeof document === 'undefined') return false
        return !!getCookie('authToken')
    },

    fetchProfile: async (): Promise<User> => {
        const response = await axiosInstance.get('/api/v1/auth/profile')
        const profile = response.data?.user

        if (!profile?.email || !profile?.role) {
            throw new Error('Profile response is missing required user fields')
        }

        const user = normalizeUser(profile)
        setCookie('user', JSON.stringify(user), 7)

        return user
    },

    refreshUser: async (): Promise<User | null> => {
        const cachedUser = authService.getUser()

        if (!authService.getToken()) {
            return cachedUser
        }

        try {
            return await authService.fetchProfile()
        } catch {
            return cachedUser
        }
    },
}

export function toUserProfile(user: User): UserProfile {
    return {
        id: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        role: user.role,
    }
}
