"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Heart } from "lucide-react"
import { useWishlistStore } from "@/stores/useWishlistStore"
import { getProductsByIds } from "@/app/actions/products"
import { ProductGrid, ProductGridSkeleton } from "@/components/product/ProductCard"
import type { Product } from "@/types"

export function WishlistClient() {
  const ids = useWishlistStore(s => s.ids)
  const toggle = useWishlistStore(s => s.toggle)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    if (!mounted) return
    if (ids.length === 0) { setProducts([]); setLoading(false); return }
    setLoading(true)
    getProductsByIds(ids).then(data => {
      setProducts(data)
      setLoading(false)
    })
  }, [ids, mounted])

  if (!mounted || loading) {
    return <ProductGridSkeleton count={4} columns={3} />
  }

  if (products.length === 0) {
    return (
      <div className="py-16 flex flex-col items-center gap-4 text-center">
        <Heart strokeWidth={1} className="w-10 h-10 text-foreground-subtle" />
        <p className="text-sm text-foreground-muted">Chưa có sản phẩm yêu thích nào.</p>
        <Link
          href="/shop"
          className="text-[10px] uppercase tracking-widest underline underline-offset-4 text-foreground-subtle hover:text-foreground transition-colors"
        >
          Khám phá sản phẩm
        </Link>
      </div>
    )
  }

  return (
    <ProductGrid
      products={products}
      columns={3}
      wishlistedIds={ids}
      onWishlistToggle={(id) => toggle(id)}
    />
  )
}
