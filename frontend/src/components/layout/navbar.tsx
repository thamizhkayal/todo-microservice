"use client"

import { useRouter } from "next/navigation"
import { Bell, LogOut } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { authService } from "@/lib/auth-service"
import type { Role } from "@/types"

interface NavbarProps {
  userName: string
  avatar: string
  role: Role
}

export function Navbar({ userName, avatar, role }: NavbarProps) {
  const router = useRouter()

  const handleLogout = async () => {
      await authService.logout()
      router.push('/login')
      router.refresh()
  }

  const handleLogServerCookies = async () => {
      try {
          const response = await fetch('/api/debug/cookies', {
              method: 'GET',
              credentials: 'include',
              cache: 'no-store',
          })

          if (!response.ok) {
              throw new Error('Failed to read server cookies')
          }

          const data = (await response.json()) as {
              cookies: Array<{
                  name: string
                  value: string
              }>
          }

          console.log('Next header cookies:', data.cookies)
      } catch (error) {
          console.error('Failed to log Next header cookies:', error)
      }
  }

  return (
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[var(--color-border)] bg-white/95 px-4 backdrop-blur md:px-6">
          <div>
              <p className="text-sm text-[var(--color-text-subtle)]">Welcome back</p>
              <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-[var(--color-text)]">{userName}</h2>
                  {role === 'ADMIN' ? <Badge variant="admin">ADMIN</Badge> : null}
                  {role === 'USER' ? <Badge variant="neutral">USER</Badge> : null}
              </div>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
              <button
                  className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--color-border)] text-[var(--color-text-subtle)] hover:bg-[var(--color-muted)]"
                  aria-label="Notifications"
              >
                  <Bell className="h-4 w-4" />
              </button>

              <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-brand-soft)] text-sm font-semibold text-[var(--color-brand-strong)]">
                  {avatar}
              </span>

              <Button variant="secondary" onClick={handleLogServerCookies}>
                  Log Server Cookies
              </Button>

              <Button variant="secondary" className="gap-2" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                  Logout
              </Button>
          </div>
      </header>
  )
}
