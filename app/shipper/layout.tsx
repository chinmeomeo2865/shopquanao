"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Truck, ClipboardList, LogOut } from "lucide-react"
import { cn } from "@/utils/cn"
import { createClient } from "@/lib/supabase"

const NAV = [
  { href: "/shipper", label: "Đơn hàng", icon: ClipboardList },
]

export default function ShipperLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router   = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/shipper/login")
  }

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-52 shrink-0 border-r border-border flex flex-col pt-8 pb-6 px-4 hidden md:flex">
        <Link href="/" className="font-logo text-2xl font-black tracking-tight italic leading-none px-3 mb-2 block">
          CHIN
        </Link>
        <div className="flex items-center gap-2 px-3 mb-6">
          <Truck strokeWidth={1.5} className="w-3.5 h-3.5 text-foreground-subtle" />
          <p className="text-[9px] uppercase tracking-[0.3em] text-foreground-subtle">Shipper Portal</p>
        </div>

        <nav className="flex flex-col gap-0.5">
          {NAV.map(item => {
            const Icon   = item.icon
            const active = pathname === item.href
            return (
              <Link key={item.href} href={item.href}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2.5 text-xs uppercase tracking-widest transition-colors duration-150",
                  active ? "bg-foreground text-background" : "text-foreground-muted hover:text-foreground hover:bg-surface"
                )}>
                <Icon strokeWidth={1.5} className="w-3.5 h-3.5 shrink-0" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto px-3">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 py-2.5 text-xs uppercase tracking-widest text-foreground-subtle hover:text-foreground transition-colors duration-150 w-full text-left"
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
