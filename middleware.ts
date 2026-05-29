import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

const PROTECTED    = ["/dashboard", "/checkout", "/admin", "/shipper"]
const ADMIN_ONLY   = ["/admin"]
const SHIPPER_ONLY = ["/shipper"]

// Các trang login riêng — không protect
const PUBLIC_EXCEPTIONS = ["/admin/login", "/shipper/login"]

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Bỏ qua trang login riêng của admin/shipper
  if (PUBLIC_EXCEPTIONS.some(p => pathname.startsWith(p))) {
    return NextResponse.next()
  }

  // Chỉ chạy trên protected routes
  const isProtected = PROTECTED.some(p => pathname.startsWith(p))
  if (!isProtected) return NextResponse.next()

  // Skip auth nếu Supabase chưa cấu hình (dev mode)
  const url  = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !anon) return NextResponse.next()

  let response = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll() },
        setAll(toSet) {
          toSet.forEach(({ name, value }) => request.cookies.set(name, value))
          response = NextResponse.next({ request })
          toSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  // Chưa đăng nhập → redirect đúng trang login theo route
  if (!user) {
    if (ADMIN_ONLY.some(p => pathname.startsWith(p))) {
      return NextResponse.redirect(new URL("/admin/login", request.url))
    }
    if (SHIPPER_ONLY.some(p => pathname.startsWith(p))) {
      return NextResponse.redirect(new URL("/shipper/login", request.url))
    }
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = "/auth/login"
    loginUrl.searchParams.set("redirect", pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Kiểm tra role cho admin và shipper
  const needsRoleCheck =
    ADMIN_ONLY.some(p => pathname.startsWith(p)) ||
    SHIPPER_ONLY.some(p => pathname.startsWith(p))

  if (needsRoleCheck) {
    const { data: profile } = await supabase
      .from("users")
      .select("role")
      .eq("id", user.id)
      .single()

    const role = profile?.role

    if (ADMIN_ONLY.some(p => pathname.startsWith(p)) && role !== "admin") {
      return NextResponse.redirect(new URL("/admin/login", request.url))
    }
    if (SHIPPER_ONLY.some(p => pathname.startsWith(p)) && role !== "shipper" && role !== "admin") {
      return NextResponse.redirect(new URL("/shipper/login", request.url))
    }
  }

  return response
}

export const config = {
  matcher: ["/dashboard/:path*", "/checkout/:path*", "/admin/:path*", "/shipper/:path*"],
}
