"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { User, Package, Heart, MapPin, Settings } from "lucide-react"
import { cn } from "@/utils/cn"
import { Container } from "@/components/layout/Container"

const NAV = [
  { href: "/dashboard",         label: "Tổng quan",   icon: User    },
  { href: "/dashboard/orders",  label: "Đơn hàng",    icon: Package },
  { href: "/dashboard/wishlist",label: "Yêu thích",   icon: Heart   },
  { href: "/dashboard/profile", label: "Tài khoản",   icon: Settings},
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <main className="min-h-screen">
      <Container>
        {/* Title row */}
        <div className="pt-5 pb-4 md:pt-6 md:pb-5 border-b border-border">
          <h1 className="text-2xl font-light tracking-tight">Dashboard</h1>
        </div>

        <div className="py-6 md:py-8 flex flex-col md:flex-row gap-8 md:gap-12 items-start">
          {/* Sidebar nav */}
          <nav className="w-full md:w-44 shrink-0 flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
            {NAV.map(item => {
              const Icon   = item.icon
              const active = pathname === item.href
              return (
                <Link key={item.href} href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2.5 text-xs uppercase tracking-widest whitespace-nowrap transition-colors duration-150",
                    active ? "bg-foreground text-background" : "text-foreground-muted hover:text-foreground hover:bg-surface"
                  )}>
                  <Icon strokeWidth={1.5} className="w-3.5 h-3.5 shrink-0" />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Content */}
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </Container>
    </main>
  )
}
