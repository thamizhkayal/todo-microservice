import { authService } from '@/lib/auth-service'
import type { Role } from '@/types'

export function useMockRole() {
    return (authService.getUser()?.role || 'USER') as Role
}
