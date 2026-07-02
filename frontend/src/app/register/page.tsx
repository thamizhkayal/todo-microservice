"use client"

import { useState } from 'react'
import { AxiosError } from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Lock, Mail, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { authService } from '@/lib/auth-service'

function getErrorMessage(error: unknown, fallback: string) {
    if (error instanceof AxiosError) {
        return (error.response?.data as { message?: string } | undefined)?.message || fallback
    }

    if (error instanceof Error && error.message) {
        return error.message
    }

    return fallback
}

export default function RegisterPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')
        setSuccess('')

        if (password !== confirmPassword) {
            setError('Passwords do not match.')
            return
        }

        setIsLoading(true)

        try {
            await authService.register({ email, password })
            setSuccess('Account created successfully. Redirecting to login...')

            setTimeout(() => {
                router.push('/login')
            }, 800)
        } catch (error: unknown) {
            const message = getErrorMessage(error, 'Failed to create account.')
            setError(message)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="grid min-h-screen place-items-center p-4">
            <Card className="w-full max-w-md p-6 md:p-8">
                <div className="mb-8 text-center">
                    <p className="text-sm font-medium text-[var(--color-brand)]">TaskOrbit</p>
                    <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--color-text)]">
                        Create Account
                    </h1>
                    <p className="mt-2 text-sm text-[var(--color-text-subtle)]">
                        Register to start managing your team tasks.
                    </p>
                </div>

                {error ? (
                    <div className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                        {error}
                    </div>
                ) : null}

                {success ? (
                    <div className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                        {success}
                    </div>
                ) : null}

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
                            placeholder="Create a password"
                            className="pl-10"
                            value={password}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="relative">
                        <UserPlus className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-[var(--color-text-muted)]" />
                        <Input
                            id="confirm-password"
                            type="password"
                            label="Confirm Password"
                            placeholder="Confirm your password"
                            className="pl-10"
                            value={confirmPassword}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setConfirmPassword(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <Button className="mt-2 w-full" size="lg" disabled={isLoading}>
                        {isLoading ? 'Creating account...' : 'Register'}
                    </Button>
                </form>

                <p className="mt-5 text-center text-sm text-[var(--color-text-subtle)]">
                    Already have an account?{' '}
                    <Link href="/login" className="font-medium text-[var(--color-brand)] hover:underline">
                        Sign in
                    </Link>
                </p>
            </Card>
        </div>
    )
}