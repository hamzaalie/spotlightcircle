import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"

export default auth(async (req) => {
  // More robust check - user must have an actual user object with an id
  const user = req.auth?.user
  const isLoggedIn = !!(user && user.id)
  const userId = user?.id
  const { pathname } = req.nextUrl

  // Protect admin routes FIRST - redirect to signin if not logged in, or show unauthorized
  if (pathname.startsWith('/admin')) {
    if (!isLoggedIn) {
      // Not logged in - redirect to signin with return URL
      const signInUrl = new URL('/auth/signin', req.url)
      signInUrl.searchParams.set('callbackUrl', pathname)
      return NextResponse.redirect(signInUrl)
    }
    if (user?.role !== 'ADMIN') {
      // Logged in but not admin - redirect to unauthorized page
      return NextResponse.redirect(new URL('/unauthorized', req.url))
    }
    // User is admin, allow access
    return NextResponse.next()
  }

  // Public routes
  const publicRoutes = ['/', '/auth/signin', '/auth/signup', '/p/', '/r/', '/unauthorized']
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route))

  // Allow payment pages for authenticated users
  if (pathname.startsWith('/payment') && !isLoggedIn) {
    return NextResponse.redirect(new URL('/auth/signin', req.url))
  }

  // Protect dashboard routes - redirect to signin if not logged in
  if (pathname.startsWith('/dashboard') && !isLoggedIn) {
    return NextResponse.redirect(new URL('/auth/signin', req.url))
  }

  // Protect onboarding route - redirect to signin if not logged in
  if (pathname.startsWith('/onboarding') && !isLoggedIn) {
    const signInUrl = new URL('/auth/signin', req.url)
    // Preserve invite parameter if present
    const inviteParam = req.nextUrl.searchParams.get('invite')
    if (inviteParam) {
      signInUrl.searchParams.set('invite', inviteParam)
    }
    return NextResponse.redirect(signInUrl)
  }

  // Redirect authenticated users away from auth pages
  if (isLoggedIn && pathname.startsWith('/auth/')) {
    // Redirect admins directly to admin panel
    if (user?.role === 'ADMIN') {
      return NextResponse.redirect(new URL('/admin', req.url))
    }
    
    const onboardingUrl = new URL('/onboarding', req.url)
    // Preserve invite parameter if present in the auth page URL
    const inviteParam = req.nextUrl.searchParams.get('invite')
    if (inviteParam) {
      onboardingUrl.searchParams.set('invite', inviteParam)
    }
    return NextResponse.redirect(onboardingUrl)
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}

