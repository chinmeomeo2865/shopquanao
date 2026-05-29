"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import {
  LayoutDashboard, Package, ShoppingBag, Tag, Eye, FolderOpen,
  Users, Shield, BarChart2, Settings, LogOut,
} from "lucide-react"
import { cn } from "@/utils/cn"
import { createClient } from "@/lib/supabase"

const NAV_GROUPS = [
  {
    label: "Tổng quan",
    items: [
      { href: "/admin",          label: "Dashboard",  icon: LayoutDashboard, exact: true  },
      { href: "/admin/reports",  label: "Báo cáo",    icon: BarChart2,       exact: false },
    ],
  },
  {
    label: "Sản phẩm",
    items: [
      { href: "/admin/products",    label: "Sản phẩm",    icon: Package,     exact: false },
      { href: "/admin/categories",  label: "Danh mục",    icon: FolderOpen,  exact: false },
      { href: "/admin/visibility",  label: "Hiển thị",    icon: Eye,         exact: false },
      { href: "/admin/promotions",  label: "Khuyến mãi",  icon: Tag,         exact: false },
    ],
  },
  {
    label: "Vận hành",
    items: [
      { href: "/admin/orders",     label: "Đơn hàng",   icon: ShoppingBag, exact: false },
      { href: "/admin/customers",  label: "Khách hàng", icon: Users,       exact: false },
      { href: "/admin/staff",      label: "Nội bộ",     icon: Shield,      exact: false },
    ],
  },
  {
    label: "Cài đặt",
    items: [
      { href: "/admin/settings", label: "Thông tin", icon: Settings, exact: false },
    ],
  },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router   = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/admin/login")
  }

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-52 shrink-0 border-r border-border flex flex-col pt-8 pb-6 px-4 hidden md:flex overflow-y-auto">
        <Link href="/" className="font-logo text-2xl font-black tracking-tight italic leading-none px-3 mb-2 block">
          CHIN
        </Link>
        <p className="text-[9px] uppercase tracking-[0.3em] text-foreground-subtle px-3 mb-6">Admin Portal</p>

        <nav className="flex flex-col gap-4">
          {NAV_GROUPS.map(group => (
            <div key={group.label}>
              <p className="text-[8px] uppercase tracking-[0.35em] text-foreground-subtle px-3 mb-1">
                {group.label}
              </p>
              <div className="flex flex-col gap-0.5">
                {group.items.map(item => {
                  const Icon   = item.icon
                  const active = item.exact
                    ? pathname === item.href
                    : pathname === item.href || pathname.startsWith(item.href + "/")
                  return (
                    <Link key={item.href} href={item.href}
                      className={cn(
                        "flex items-center gap-2.5 px-3 py-2 text-xs uppercase tracking-widest transition-colors duration-150",
                        active ? "bg-foreground text-background" : "text-foreground-muted hover:text-foreground hover:bg-surface"
                      )}>
                      <Icon strokeWidth={1.5} className="w-3.5 h-3.5 shrink-0" />
                      {item.label}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="mt-auto px-3 pt-4 border-t border-border">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 px-0 py-2.5 text-xs uppercase tracking-widest text-foreground-subtle hover:text-foreground transition-colors duration-150 w-full text-left"
          >
            <LogOut strokeWidth={1.5} className="w-3.5 h-3.5 shrink-0" />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 p-6 md:p-10">{children}</main>
    </div>
  )
}
