"use client"

import { usePathname } from "next/navigation"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"

export function StoreShell({ children }: { children: React.ReactNode }) {
  const pathname  = usePathname()
  const isBackend = pathname.startsWith("/admin") || pathname.startsWith("/shipper")

  if (isBackend) return <>{children}</>

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
