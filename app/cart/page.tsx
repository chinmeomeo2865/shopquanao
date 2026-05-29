"use client"

import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useCartStore } from "@/stores/useCartStore"
import { CartItem } from "@/components/cart/CartItem"
import { CartSummary } from "@/components/cart/CartSummary"
import { Container } from "@/components/layout/Container"
import { useEffect, useState } from "react"

export default function CartPage() {
  const items = useCartStore(s => s.items)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) return (
    <main className="min-h-screen">
      <div className="border-b border-border">
        <Container>
          <div className="py-10 md:py-14">
            <h1 className="text-3xl md:text-4xl font-light tracking-tight">Giỏ hàng</h1>
            <p className="text-sm text-foreground-muted mt-1 h-5 w-24 bg-surface animate-pulse rounded" />
          </div>
        </Container>
      </div>
    </main>
  )

  return (
    <main className="min-h-screen">
      <div className="border-b border-border">
        <Container>
          <div className="py-10 md:py-14">
            <h1 className="text-3xl md:text-4xl font-light tracking-tight">Giỏ hàng</h1>
            <p className="text-sm text-foreground-muted mt-1">{items.length} sản phẩm</p>
          </div>
        </Container>
      </div>

      <Container>
        {items.length === 0 ? (
          <div className="py-32 flex flex-col items-center gap-5 text-center">
            <ShoppingBag strokeWidth={1} className="w-12 h-12 text-foreground-subtle" />
            <div>
              <p className="text-lg font-light">Giỏ hàng trống</p>
              <p className="text-sm text-foreground-muted mt-1">Thêm sản phẩm để tiếp tục</p>
            </div>
            <Link
              href="/shop"
              className="h-11 px-8 flex items-center bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors"
            >
              Khám phá sản phẩm
            </Link>
          </div>
        ) : (
          <div className="py-10 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 lg:gap-14 items-start">
            {/* Items */}
            <div>
              {items.map(item => (
                <CartItem
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  item={item}
                />
              ))}
            </div>

            {/* Summary */}
            <CartSummary />
          </div>
        )}
      </Container>
    </main>
  )
}
