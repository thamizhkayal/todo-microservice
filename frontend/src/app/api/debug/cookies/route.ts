import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
    const cookieStore = await cookies()
    console.log(cookieStore, 'cookieStore==========>')
  const allCookies = cookieStore.getAll().map(cookie => ({
    name: cookie.name,
    value: cookie.value,
  }))

  return NextResponse.json({
    cookies: allCookies,
  })
}