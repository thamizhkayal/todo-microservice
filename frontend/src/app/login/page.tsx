"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Lock, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { authService } from "@/lib/auth-service"

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard"

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      await authService.login(email, password)
      router.push(callbackUrl)
      router.refresh()
    } catch (err: any) {
      const message = err.response?.data?.message || "Invalid email or password."
      setError(message)
      console.error("Login error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="grid min-h-screen place-items-center p-4">
      <Card className="w-full max-w-md p-6 md:p-8">
        <div className="mb-8 text-center">
          <p className="text-sm font-medium text-[var(--color-brand)]">TaskOrbit</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--color-text)]">Welcome Back</h1>
          <p className="mt-2 text-sm text-[var(--color-text-subtle)]">
            Sign in to continue managing your team tasks.
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-[var(--color-text-muted)]" />
            <Input
              id="email"
              type="email"
              label="Email"
              placeholder="you@company.com"
              className="pl-10"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-[var(--color-text-muted)]" />
            <Input
              id="password"
              type="password"
              label="Password"
              placeholder="Enter your password"
              className="pl-10"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <Button className="mt-2 w-full" size="lg" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Login"}
          </Button>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm">
          <Link href="/dashboard" className="text-[var(--color-brand)] hover:underline">
            View Dashboard
          </Link>
          <span className="text-[var(--color-text-muted)]">|</span>
          <Link href="/todos" className="text-[var(--color-brand)] hover:underline">
            View Todos
          </Link>
        </div>
      </Card>
    </div>
  )
}

