"use client"

import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Search, Heart, ShoppingBag, User, Menu, X, ArrowRight, LogOut, LayoutDashboard } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/utils/cn"
import { NAV_LINKS, NAV_HEIGHT } from "@/design-system/tokens"
import { useCartStore } from "@/stores/useCartStore"
import { useWishlistStore } from "@/stores/useWishlistStore"
import { useAuth } from "@/hooks/useAuth"
import { createClient, supabaseConfigured } from "@/lib/supabase"
import { useSearch } from "@/hooks/useSearch"

function fmtPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}

export function Navbar() {
  const router        = useRouter()
  const cartCount     = useCartStore(s => s.totalItems())
  const wishlistCount = useWishlistStore(s => s.ids.length)
  const { user, dashboardHref } = useAuth()
  const { query, setQuery, results, loading, clear } = useSearch()
  const [scrolled, setScrolled]       = useState(false)
  const [menuOpen, setMenuOpen]       = useState(false)
  const [searchOpen, setSearchOpen]   = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const searchRef  = useRef<HTMLInputElement>(null)
  const accountRef = useRef<HTMLDivElement>(null)

  const closeSearch = () => { setSearchOpen(false); clear() }

  const handleLogout = async () => {
    if (!supabaseConfigured) return
    const supabase = createClient()
    await supabase.auth.signOut()
    setAccountOpen(false)
    router.push("/")
    router.refresh()
  }

  // Close account dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  // Detect scroll for background transition
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 50)
  }, [searchOpen])

  // Escape to close search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && searchOpen) closeSearch()
    }
    document.addEventListener("keydown", handler)
    return () => document.removeEventListener("keydown", handler)
  }, [searchOpen])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50",
          "transition-all duration-300 ease-out",
          scrolled
            ? "bg-background border-b border-border"
            : "bg-background/95 backdrop-blur-sm"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={cn("relative flex items-center justify-between", NAV_HEIGHT)}>

            {/* ---- Left: hamburger (mobile) ---- */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="flex items-center justify-center w-9 h-9 -ml-2 text-foreground hover:text-foreground-muted transition-colors duration-200"
              >
                <Menu strokeWidth={1.5} className="w-5 h-5" />
              </button>
            </div>

            {/* ---- Logo ---- */}
            <Link
              href="/"
              className={cn(
                "font-logo text-[2rem] font-black tracking-tight italic",
                "absolute left-1/2 -translate-x-1/2",
                "lg:static lg:translate-x-0",
                "hover:opacity-70 transition-opacity duration-200 leading-none"
              )}
            >
              CHIN
            </Link>

            {/* ---- Center: desktop nav (absolutely centered) ---- */}
            <nav
              className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-2xs tracking-widest uppercase",
                    "text-foreground-muted hover:text-foreground",
                    "transition-colors duration-200",
                    "after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-foreground",
                    "after:transition-all after:duration-300 after:ease-out",
                    "hover:after:w-full"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* ---- Right: action icons ---- */}
            <div className="flex items-center gap-0.5">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="hidden lg:flex items-center justify-center w-9 h-9 text-foreground hover:text-foreground-muted transition-colors duration-200"
              >
                <Search strokeWidth={1.5} className="w-4 h-4" />
              </button>

              {/* Wishlist */}
              <Link
                href="/dashboard/wishlist"
                aria-label={`Wishlist (${wishlistCount})`}
                className="hidden lg:flex items-center justify-center w-9 h-9 relative text-foreground hover:text-foreground-muted transition-colors duration-200"
              >
                <Heart strokeWidth={1.5} className="w-4 h-4" />
                {wishlistCount > 0 && (
                  <CountBadge count={wishlistCount} />
                )}
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                aria-label={`Cart (${cartCount} items)`}
                className="flex items-center justify-center w-9 h-9 relative text-foreground hover:text-foreground-muted transition-colors duration-200"
              >
                <ShoppingBag strokeWidth={1.5} className="w-4 h-4" />
                {cartCount > 0 && (
                  <CountBadge count={cartCount} />
                )}
              </Link>

              {/* Account */}
              <div ref={accountRef} className="hidden lg:block relative">
                {user ? (
                  <>
                    <button
                      onClick={() => setAccountOpen(v => !v)}
                      aria-label="Account menu"
                      className="flex items-center justify-center w-9 h-9 text-foreground hover:text-foreground-muted transition-colors duration-200"
                    >
                      <User strokeWidth={1.5} className="w-4 h-4" />
                    </button>
                    <AnimatePresence>
                      {accountOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 top-full mt-2 w-52 bg-background border border-border shadow-sm z-10"
                        >
                          <div className="px-4 py-3 border-b border-border">
                            <p className="text-[10px] uppercase tracking-widest text-foreground-subtle">Đã đăng nhập</p>
                            <p className="text-xs text-foreground mt-0.5 truncate">{user.email}</p>
                          </div>
                          <Link
                            href={dashboardHref}
                            onClick={() => setAccountOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-3 text-xs tracking-widest uppercase text-foreground-muted hover:text-foreground hover:bg-surface transition-colors"
                          >
                            <LayoutDashboard strokeWidth={1.5} className="w-3.5 h-3.5" />
                            Dashboard
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2.5 px-4 py-3 text-xs tracking-widest uppercase text-foreground-muted hover:text-foreground hover:bg-surface transition-colors border-t border-border"
                          >
                            <LogOut strokeWidth={1.5} className="w-3.5 h-3.5" />
                            Đăng xuất
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href="/auth/login"
                    aria-label="Login"
                    className="flex items-center justify-center w-9 h-9 text-foreground hover:text-foreground-muted transition-colors duration-200"
                  >
                    <User strokeWidth={1.5} className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Spacer so content doesn't go under fixed navbar */}
      <div className={NAV_HEIGHT} aria-hidden />

      {/* ============================================================
          MOBILE MENU
          ============================================================ */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-overlay/30 z-40 lg:hidden"
              onClick={() => setMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "fixed top-0 left-0 bottom-0 w-[280px] z-50 lg:hidden",
                "bg-background flex flex-col border-r border-border"
              )}
            >
              {/* Drawer header */}
              <div className={cn("flex items-center justify-between px-6 border-b border-border shrink-0", NAV_HEIGHT)}>
                <Link
                  href="/"
                  className="font-logo text-2xl font-black tracking-tight italic leading-none"
                  onClick={() => setMenuOpen(false)}
                >
                  CHIN
                </Link>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex items-center justify-center w-8 h-8 text-foreground hover:text-foreground-muted transition-colors duration-200"
                >
                  <X strokeWidth={1.5} className="w-5 h-5" />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex flex-col px-6 pt-8 gap-1 flex-1 overflow-y-auto">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between py-3.5 border-b border-border group"
                    >
                      <span className="text-sm tracking-widest uppercase text-foreground group-hover:text-foreground-muted transition-colors duration-200">
                        {link.label}
                      </span>
                      <ArrowRight
                        strokeWidth={1.5}
                        className="w-4 h-4 text-foreground-subtle group-hover:translate-x-1 transition-transform duration-200"
                      />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Drawer footer actions */}
              <div className="px-6 py-6 border-t border-border shrink-0 flex items-center gap-5">
                {user ? (
                  <>
                    <Link
                      href={dashboardHref}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 text-xs tracking-widest uppercase text-foreground-muted hover:text-foreground transition-colors duration-200"
                    >
                      <LayoutDashboard strokeWidth={1.5} className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <button
                      onClick={() => { setMenuOpen(false); handleLogout() }}
                      className="flex items-center gap-2 text-xs tracking-widest uppercase text-foreground-muted hover:text-foreground transition-colors duration-200"
                    >
                      <LogOut strokeWidth={1.5} className="w-4 h-4" />
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    href="/auth/login"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 text-xs tracking-widest uppercase text-foreground-muted hover:text-foreground transition-colors duration-200"
                  >
                    <User strokeWidth={1.5} className="w-4 h-4" />
                    Login
                  </Link>
                )}
                <button
                  onClick={() => { setMenuOpen(false); setSearchOpen(true) }}
                  className="flex items-center gap-2 text-xs tracking-widest uppercase text-foreground-muted hover:text-foreground transition-colors duration-200"
                >
                  <Search strokeWidth={1.5} className="w-4 h-4" />
                  Search
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ============================================================
          SEARCH OVERLAY
          ============================================================ */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            key="search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-background flex flex-col"
          >
            {/* Search header */}
            <div className={cn("flex items-center gap-4 px-6 border-b border-border shrink-0", NAV_HEIGHT)}>
              <Search strokeWidth={1.5} className="w-5 h-5 text-foreground-subtle shrink-0" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Tìm kiếm sản phẩm…"
                className="flex-1 bg-transparent text-base text-foreground placeholder:text-foreground-subtle focus:outline-none"
              />
              <button
                onClick={closeSearch}
                aria-label="Close search"
                className="flex items-center justify-center w-9 h-9 text-foreground hover:text-foreground-muted transition-colors duration-200"
              >
                <X strokeWidth={1.5} className="w-5 h-5" />
              </button>
            </div>

            {/* Search body */}
            <div className="px-6 pt-8 flex-1 overflow-y-auto">
              {/* Loading skeleton */}
              {loading && (
                <div className="space-y-0 divide-y divide-border">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-4 py-3">
                      <div className="w-12 h-16 bg-surface animate-pulse shrink-0" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3 w-40 bg-surface animate-pulse" />
                        <div className="h-2.5 w-20 bg-surface animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Results */}
              {!loading && results.length > 0 && (
                <div className="divide-y divide-border">
                  {results.map(p => (
                    <Link
                      key={p.id}
                      href={`/shop/${p.slug}`}
                      onClick={closeSearch}
                      className="flex items-center gap-4 py-3 hover:bg-surface -mx-6 px-6 transition-colors"
                    >
                      <div className="relative w-12 h-16 bg-surface shrink-0 overflow-hidden">
                        {p.images?.[0] && (
                          <Image src={p.images[0]} alt={p.name} fill sizes="48px" className="object-cover" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-widest text-foreground truncate">{p.name}</p>
                        <p className="text-xs tabular-nums text-foreground-muted mt-0.5">
                          {fmtPrice(p.discount_price ?? p.price)}
                        </p>
                        <p className="text-[9px] uppercase tracking-widest text-foreground-subtle mt-0.5">{p.category}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* View all results link */}
              {!loading && results.length > 0 && (
                <Link
                  href={`/shop?q=${encodeURIComponent(query)}`}
                  onClick={closeSearch}
                  className="flex items-center gap-2 mt-4 py-3 border-t border-border text-[10px] uppercase tracking-widest text-foreground-muted hover:text-foreground transition-colors group"
                >
                  Xem tất cả kết quả cho &ldquo;{query}&rdquo;
                  <ArrowRight strokeWidth={1.5} className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              )}

              {/* Empty state */}
              {!loading && query.length >= 2 && results.length === 0 && (
                <p className="text-sm text-foreground-muted">
                  Không tìm thấy kết quả cho &ldquo;{query}&rdquo;
                </p>
              )}

              {/* Default: popular searches */}
              {!loading && query.length < 2 && (
                <>
                  <p className="text-[9px] uppercase tracking-widest text-foreground-subtle mb-4">
                    Tìm kiếm phổ biến
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["T-Shirts", "Knitwear", "Pants", "Outerwear", "New In"].map(term => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="text-xs border border-border px-3 py-1.5 hover:border-border-strong hover:bg-surface transition-colors duration-200"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ---- Count badge chip ---- */
function CountBadge({ count }: { count: number }) {
  return (
    <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-0.5 flex items-center justify-center bg-foreground text-background text-[9px] font-medium rounded-full">
      {count > 9 ? "9+" : count}
    </span>
  )
}
