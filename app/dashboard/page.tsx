import Link from "next/link"
import { Package, Heart, MapPin } from "lucide-react"
import { createServerSupabaseClient } from "@/lib/supabase-server"
import { getUserOrders } from "@/services/orders"
import { getWishlistCount } from "@/services/wishlist"

function formatPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })
}

function statusColor(s: string) {
  if (s === "processing") return "text-foreground"
  if (s === "shipped")    return "text-foreground-muted"
  return "text-foreground-subtle"
}

function statusLabel(s: string) {
  const map: Record<string, string> = {
    processing: "Đang xử lý",
    shipped:    "Đang giao",
    delivered:  "Đã giao",
    cancelled:  "Đã huỷ",
  }
  return map[s] ?? s
}

export default async function DashboardPage() {
  const supabase    = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [orders, wishlistCount] = await Promise.all([
    getUserOrders(),
    user ? getWishlistCount(user.id) : Promise.resolve(0),
  ])

  const displayName = user?.user_metadata?.full_name
    ?? user?.email?.split("@")[0]
    ?? "bạn"

  const stats = [
    { label: "Đơn hàng",  value: String(orders.length), href: "/dashboard/orders",  icon: Package },
    { label: "Yêu thích", value: String(wishlistCount),  href: "/dashboard/wishlist", icon: Heart  },
    { label: "Hồ sơ",     value: "→",                    href: "/dashboard/profile",  icon: MapPin },
  ]

  const recentOrders = orders.slice(0, 3)

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-light tracking-tight">Xin chào, {displayName}!</h2>
        <p className="text-sm text-foreground-muted mt-1">Quản lý đơn hàng và tài khoản của bạn tại đây.</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {stats.map(s => {
          const Icon = s.icon
          return (
            <Link key={s.href} href={s.href}
              className="p-5 border border-border hover:border-border-strong transition-colors group">
              <Icon strokeWidth={1.5} className="w-5 h-5 text-foreground-subtle mb-3" />
              <p className="text-2xl font-light tabular-nums">{s.value}</p>
              <p className="text-[10px] uppercase tracking-widest text-foreground-muted mt-1">{s.label}</p>
            </Link>
          )
        })}
      </div>

      <div>
        <h3 className="text-sm uppercase tracking-[0.2em] mb-4">Đơn hàng gần đây</h3>
        {recentOrders.length === 0 ? (
          <div className="border border-border p-8 text-center">
            <p className="text-sm text-foreground-muted">Bạn chưa có đơn hàng nào.</p>
            <Link href="/shop"
              className="mt-3 inline-block text-[10px] uppercase tracking-widest underline underline-offset-4 text-foreground-subtle hover:text-foreground transition-colors">
              Khám phá sản phẩm
            </Link>
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-border border border-border">
            {recentOrders.map(o => (
              <div key={o.id} className="flex items-center justify-between p-4 text-sm">
                <div>
                  <p className="font-medium text-xs">#{o.id.slice(0, 8).toUpperCase()}</p>
                  <p className="text-xs text-foreground-muted mt-0.5">{formatDate(o.created_at)}</p>
                </div>
                <div className="text-right">
                  <p className="tabular-nums">{formatPrice(o.total)}</p>
                  <p className={`text-[10px] uppercase tracking-widest mt-0.5 ${statusColor(o.shipping_status)}`}>
                    {statusLabel(o.shipping_status)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
