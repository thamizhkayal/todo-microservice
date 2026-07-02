import type { ReactNode } from "react"
import { cookies } from 'next/headers'
import { MobileMenu } from '@/components/layout/mobile-menu'
import { Navbar } from '@/components/layout/navbar'
import { Sidebar } from '@/components/layout/sidebar'
import type { Role } from '@/types'

interface AppShellProps {
    children: ReactNode
}

export async function AppShell({ children }: AppShellProps) {
    const cookieStore = await cookies()
    const userCookie = cookieStore.get('user')?.value

    let userName = 'Workspace User'
    let userRole: Role = 'USER'
    let userAvatar = 'WU'

    if (userCookie) {
        try {
            const user = JSON.parse(decodeURIComponent(userCookie)) as {
                name?: string
                role?: Role
                avatar?: string
            }

            userName = user.name || userName
            userRole = user.role || userRole
            userAvatar = user.avatar || userAvatar
        } catch {
            // Ignore malformed user cookies and keep fallbacks.
        }
    }

    return (
        <div className="min-h-screen bg-[var(--color-bg)]">
            <div className="mx-auto flex min-h-screen max-w-[1400px]">
                <Sidebar />
                <div className="flex flex-1 flex-col">
                    <Navbar userName={userName} avatar={userAvatar} role={userRole} />
                    <MobileMenu />
                    <main className="flex-1 p-4 md:p-6">{children}</main>
                </div>
            </div>
        </div>
    )
}
