import { getToken } from "next-auth/jwt"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname

  if (path.startsWith("/academy")) {
    return NextResponse.next()
  }

  const rawToken = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })
  const token = rawToken && (rawToken as any).role !== "BLOCKED" && !(rawToken as any).revoked ? rawToken : null

  // Evaluación Comercial de Ventas: visible solo iniciando sesión con perfil ATOMIC
  if (path === "/calidad-comercial.html") {
    if (!token) {
      const loginUrl = new URL("/login", req.url)
      loginUrl.searchParams.set("callbackUrl", "/calidad-comercial.html")
      return NextResponse.redirect(loginUrl)
    }
  }

  // Rutas de Matriz de Precios, Escritorio Virtual y Catálogo: Acceso estrictamente con login
  if (
    path.startsWith("/web/precios-vendedor") ||
    path.startsWith("/web/matriz-precios") ||
    path.startsWith("/precios-internos") ||
    path.startsWith("/dashboard/matriz-precios") ||
    path.startsWith("/dashboard/shop") ||
    path.startsWith("/dashboard/prices")
  ) {
    if (!token) {
      const loginUrl = new URL("/login", req.url)
      loginUrl.searchParams.set(
        "callbackUrl",
        path.startsWith("/web/precios-vendedor") ? "/dashboard/precios-vendedor" : path
      )
      return NextResponse.redirect(loginUrl)
    }
  }

  // Bloquear rutas API privadas si no hay JWT válido (las rutas individuales también validan rol y propiedad)
  const isProtectedApi =
    path.startsWith("/api/admin") ||
    path.startsWith("/api/marketing") ||
    path.startsWith("/api/debug") ||
    path === "/api/debug-chat" ||
    path === "/api/whatsapp-test" ||
    path.startsWith("/api/academy") ||
    path.startsWith("/api/icaro") ||
    path.startsWith("/api/social") ||
    path.startsWith("/api/retro") ||
    path.startsWith("/api/users") ||
    path.startsWith("/api/crm") ||
    path.startsWith("/api/karen") ||
    path.startsWith("/api/products") ||
    (path.startsWith("/api/whatsapp") &&
      path !== "/api/whatsapp/webhook" &&
      path !== "/api/whatsapp/catalog")

  if (isProtectedApi && !token) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  if (path.startsWith("/admin") && token?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/login?error=Unauthorized", req.url))
  }

  if (path.startsWith("/dashboard") && !token) {
    const loginUrl = new URL("/login", req.url)
    loginUrl.searchParams.set("callbackUrl", path)
    return NextResponse.redirect(loginUrl)
  }

  const response = NextResponse.next()
  if (path.startsWith("/web") || path.startsWith("/dashboard") || path.startsWith("/api") || path.startsWith("/precios-internos") || path === "/calidad-comercial.html") {
    response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0, s-maxage=0")
    response.headers.set("Pragma", "no-cache")
    response.headers.set("Expires", "0")
    response.headers.set("Surrogate-Control", "no-store")
  }
  return response
}

export const config = {
  matcher: [
    "/calidad-comercial.html",
    "/web",
    "/web/:path*",
    "/precios-internos",
    "/precios-internos/:path*",
    "/dashboard/:path*",
    "/admin/:path*",
    "/academy/:path*",
    "/api/admin/:path*",
    "/api/academy/:path*",
    "/api/marketing/:path*",
    "/api/debug/:path*",
    "/api/debug-chat",
    "/api/whatsapp-test",
    "/api/icaro/:path*",
    "/api/social/:path*",
    "/api/retro/:path*",
    "/api/karen/:path*",
    "/api/products/:path*",
    "/api/users/:path*",
    "/api/whatsapp/:path*",
    "/api/crm/:path*",
  ],
}

