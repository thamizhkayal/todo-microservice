import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'

const apiUrl = process.env.NEXT_PUBLIC_API_URL || ''

type RetriableRequestConfig = InternalAxiosRequestConfig & {
    _retry?: boolean
}

let refreshRequest: Promise<string | null> | null = null

export const axiosInstance = axios.create({
    baseURL: apiUrl || undefined,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
})

export function getCookie(name: string): string | null {
    if (typeof document === 'undefined') return null

    const nameEQ = `${name}=`
    const cookies = document.cookie.split(';')

    for (const cookieValue of cookies) {
        const cookie = cookieValue.trim()
        if (cookie.startsWith(nameEQ)) {
            return decodeURIComponent(cookie.substring(nameEQ.length))
        }
    }

    return null
}

export function setCookie(name: string, value: string, days: number = 7) {
    const date = new Date()
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
    const expires = `expires=${date.toUTCString()}`

    document.cookie = `${name}=${encodeURIComponent(value)};${expires};path=/`
}

export function deleteCookie(name: string) {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/`
}

export function clearAuthStorage() {
    if (typeof document === 'undefined') return

    deleteCookie('authToken')
    deleteCookie('user')
}

export function storeAccessToken(token: string) {
    if (typeof document === 'undefined') return

    setCookie('authToken', token, 7)
}

async function refreshAccessToken() {
    if (!refreshRequest) {
        refreshRequest = axios
            .post(
                `${apiUrl}/api/v1/auth/refresh-token`,
                {},
                {
                    withCredentials: true,
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            )
            .then(response => {
                const nextToken = response.data?.accessToken

                if (!nextToken) {
                    throw new Error('Refresh endpoint did not return an access token')
                }

                storeAccessToken(nextToken)
                return nextToken as string
            })
            .finally(() => {
                refreshRequest = null
            })
    }

    return refreshRequest
}

axiosInstance.interceptors.request.use(config => {
    const token = getCookie('authToken')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

axiosInstance.interceptors.response.use(
    response => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as RetriableRequestConfig | undefined
        const status = error.response?.status
        const requestUrl = originalRequest?.url || ''
        const isRefreshRequest = requestUrl.includes('/api/v1/auth/refresh-token')
        const isLoginRequest = requestUrl.includes('/api/v1/auth/login')

        if (
            status === 401 &&
            originalRequest &&
            !originalRequest._retry &&
            !isRefreshRequest &&
            !isLoginRequest
        ) {
            originalRequest._retry = true

            try {
                const nextToken = await refreshAccessToken()

                if (nextToken) {
                    originalRequest.headers.Authorization = `Bearer ${nextToken}`
                }

                return axiosInstance(originalRequest)
            } catch (refreshError) {
                clearAuthStorage()

                if (typeof window !== 'undefined') {
                    window.location.href = '/login'
                }

                return Promise.reject(refreshError)
            }
        }

        return Promise.reject(error)
    }
)
