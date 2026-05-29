"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { ProductGrid } from "@/components/product/ProductCard"
import { FilterSidebar } from "@/components/shop/FilterSidebar"
import { SortBar } from "@/components/shop/SortBar"
import { Container } from "@/components/layout/Container"
import { useCartStore } from "@/stores/useCartStore"
import type { Product } from "@/types"

interface Props {
  products: Product[]
  title?: string
}

export function ShopContent({ products, title = "Shop" }: Props) {
  const [filterOpen, setFilterOpen] = useState(false)
  const searchParams = useSearchParams()
  const addItem = useCartStore(s => s.addItem)

  const category = searchParams.get("category") ?? ""
  const size     = searchParams.get("size") ?? ""
  const gender   = searchParams.get("gender") ?? ""
  const minPrice = Number(searchParams.get("minPrice") ?? 0)
  const maxPrice = Number(searchParams.get("maxPrice") ?? Infinity)
  const sale     = searchParams.get("sale") === "true"
  const sort     = searchParams.get("sort") ?? "newest"
  const q        = searchParams.get("q") ?? ""

  const filtered = useMemo(() => {
    let list = [...products]

    if (category) list = list.filter(p => p.category.toLowerCase().replace(/\s+/g,"-") === category)
    if (size)     list = list.filter(p => p.sizes.includes(size))
    if (gender)   list = list.filter(p => p.gender === gender || p.gender === "unisex")
    if (minPrice) list = list.filter(p => p.price >= minPrice)
    if (maxPrice !== Infinity) list = list.filter(p => p.price <= maxPrice)
    if (sale)     list = list.filter(p => !!p.discount_price)
    if (q)        list = list.filter(p => p.name.toLowerCase().includes(q.toLowerCase()))

    switch (sort) {
      case "price_asc":  list.sort((a,b) => (a.discount_price??a.price) - (b.discount_price??b.price)); break
      case "price_desc": list.sort((a,b) => (b.discount_price??b.price) - (a.discount_price??a.price)); break
      case "featured":   list.sort((a,b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break
      default:           list.sort((a,b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }
    return list
  }, [products, category, size, gender, minPrice, maxPrice, sale, sort, q])

  const handleAddToCart = (product: Product, size?: string) => {
    addItem(product, size ?? product.sizes[0] ?? "", product.colors[0] ?? "")
  }

  return (
    <Container>
      {/* Title row */}
      <div className="pt-5 pb-4 md:pt-6 md:pb-5 border-b border-border">
        <h1 className="text-2xl font-light tracking-tight">{title}</h1>
      </div>

      <div className="py-6 md:py-8 flex gap-10 lg:gap-14">

        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-52 shrink-0 pt-1">
          <FilterSidebar />
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <SortBar count={filtered.length} onFilterClick={() => setFilterOpen(true)} />

          {filtered.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-foreground-muted text-sm">Không tìm thấy sản phẩm nào.</p>
              <button
                onClick={() => window.location.href = "/shop"}
                className="mt-4 text-[10px] uppercase tracking-widest underline underline-offset-4 text-foreground-subtle hover:text-foreground transition-colors"
              >
                Xoá bộ lọc
              </button>
            </div>
          ) : (
            <ProductGrid
              products={filtered}
              priority={4}
              columns={3}
              onAddToCart={handleAddToCart}
            />
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-overlay/30 z-40 lg:hidden"
              onClick={() => setFilterOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 left-0 bottom-0 w-72 bg-background z-50 overflow-y-auto p-6"
            >
              <FilterSidebar onClose={() => setFilterOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </Container>
  )
}
