import type { ReactNode } from "react"
import { currentUser } from "@/lib/mock-data"
import { MobileMenu } from "@/components/layout/mobile-menu"
import { Navbar } from "@/components/layout/navbar"
import { Sidebar } from "@/components/layout/sidebar"
import type { Role } from "@/types"

interface AppShellProps {
  children: ReactNode
}

export async function AppShell({ children }: AppShellProps) {
  // Use mock data for user information
  // In production, you would fetch this from your backend using the auth token from cookies
  const userName = currentUser.name
  const userRole = (currentUser.role as Role) || "ADMIN"
  const userAvatar = currentUser.avatar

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
