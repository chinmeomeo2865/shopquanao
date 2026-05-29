"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, X } from "lucide-react"
import { useState } from "react"
import { useCartStore, type CartItem as CartItemType } from "@/stores/useCartStore"

function formatPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}

export function CartItem({ item }: { item: CartItemType }) {
  const { updateQty, removeItem } = useCartStore()
  const price = item.product.discount_price ?? item.product.price
  const [imgError, setImgError] = useState(false)

  return (
    <div className="flex gap-4 py-5 border-b border-border">
      {/* Image */}
      <Link href={`/shop/${item.product.slug}`} className="shrink-0 relative w-20 md:w-24 aspect-[3/4] bg-surface overflow-hidden">
        {!imgError && item.product.images[0] ? (
          <Image
            src={item.product.images[0]}
            alt={item.product.name}
            fill
            sizes="96px"
            className="object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 bg-surface-hover flex items-center justify-center">
            <span className="text-[8px] uppercase tracking-widest text-foreground-subtle">CHIN</span>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-foreground-subtle">{item.product.category}</p>
            <Link href={`/shop/${item.product.slug}`} className="text-sm hover:text-foreground-muted transition-colors">
              {item.product.name}
            </Link>
          </div>
          <button
            onClick={() => removeItem(item.product.id, item.size, item.color)}
            className="shrink-0 text-foreground-subtle hover:text-foreground transition-colors"
          >
            <X strokeWidth={1.5} className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs text-foreground-muted">
          {item.size  && <span>Size: {item.size}</span>}
          {item.color && (
            <span className="flex items-center gap-1">
              Màu:
              <span className="w-3 h-3 rounded-full border border-border-strong inline-block" style={{ backgroundColor: item.color }} />
            </span>
          )}
        </div>

        <div className="flex items-center justify-between mt-auto pt-1">
          {/* Qty */}
          <div className="flex items-center border border-border">
            <button
              onClick={() => updateQty(item.product.id, item.size, item.color, item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center hover:bg-surface transition-colors"
            >
              <Minus strokeWidth={1.5} className="w-3 h-3" />
            </button>
            <span className="w-8 text-center text-xs tabular-nums">{item.quantity}</span>
            <button
              onClick={() => updateQty(item.product.id, item.size, item.color, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center hover:bg-surface transition-colors"
            >
              <Plus strokeWidth={1.5} className="w-3 h-3" />
            </button>
          </div>

          {/* Price */}
          <p className="text-sm font-medium tabular-nums">{formatPrice(price * item.quantity)}</p>
        </div>
      </div>
    </div>
  )
}
