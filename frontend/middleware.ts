import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('authToken')?.value

  // Public routes that don't require authentication
  const publicRoutes = ['/login', '/register', '/']

  // Check if the current path is a public route
  const isPublicRoute = publicRoutes.some(route => {
      if (route === '/') {
          return request.nextUrl.pathname === route
      }

      return request.nextUrl.pathname === route || request.nextUrl.pathname.startsWith(`${route}/`)
  })

  // If user is not authenticated and trying to access a protected route
  if (!token && !isPublicRoute) {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('callbackUrl', request.nextUrl.pathname)
      return NextResponse.redirect(loginUrl)
  }

  // If user is authenticated and trying to access an auth page, redirect to dashboard
  if (token && ['/login', '/register'].includes(request.nextUrl.pathname)) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    // Match all request paths except for the ones starting with:
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
