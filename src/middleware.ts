import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const isAuth = !!token
    const isAuthPage = req.nextUrl.pathname.startsWith('/auth')
    const isApiRoute = req.nextUrl.pathname.startsWith('/api')
    const isPublicRoute = req.nextUrl.pathname === '/' || req.nextUrl.pathname.startsWith('/public')

    // Redirecionar usuários autenticados da página de login
    if (isAuthPage && isAuth) {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }

    // Proteger rotas privadas
    if (!isAuth && !isPublicRoute && !isApiRoute) {
      return NextResponse.redirect(new URL('/auth/signin', req.url))
    }

    // Verificar se o usuário tem acesso ao tenant correto
    if (isAuth && !isApiRoute && !isPublicRoute) {
      const pathSegments = req.nextUrl.pathname.split('/')
      const tenantSlug = pathSegments[1]
      
      // Se a URL contém um tenant slug, verificar se é o correto
      if (tenantSlug && tenantSlug !== token?.tenantSlug) {
        return NextResponse.redirect(new URL('/dashboard', req.url))
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const isApiRoute = req.nextUrl.pathname.startsWith('/api')
        const isPublicRoute = req.nextUrl.pathname === '/' || req.nextUrl.pathname.startsWith('/public')
        const isAuthPage = req.nextUrl.pathname.startsWith('/auth')
        
        // Permitir acesso a rotas públicas e de autenticação
        if (isPublicRoute || isAuthPage) {
          return true
        }

        // Para rotas da API, verificar se está autenticado
        if (isApiRoute) {
          return !!token
        }

        // Para outras rotas, verificar autenticação
        return !!token
      },
    },
  }
)

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/api/:path*',
    '/auth/:path*'
  ]
}
