"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronDown, MapPin, Phone, User } from "lucide-react"
import { OrderStatusSelect } from "./OrderStatusSelect"
import type { Order, CartItem } from "@/types"

function formatPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })
}

export function AdminOrderCard({ order }: { order: Order }) {
  const [open, setOpen] = useState(false)
  const items = Array.isArray(order.items) ? (order.items as CartItem[]) : []
  const addr  = order.address

  return (
    <div className="border-b border-border last:border-b-0">
      {/* Summary row — click to expand */}
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-4 py-3.5 items-center hover:bg-surface transition-colors text-left"
      >
        <div>
          <p className="text-sm">#{order.id.slice(0, 8).toUpperCase()}</p>
          <p className="text-[10px] text-foreground-subtle">{items.length} sản phẩm</p>
        </div>
        <span className="text-xs text-foreground-muted">{formatDate(order.created_at)}</span>
        <span className="text-xs tabular-nums">{formatPrice(order.total)}</span>
        {/* Stop propagation so status dropdown click doesn't toggle the row */}
        <span onClick={e => e.stopPropagation()}>
          <OrderStatusSelect orderId={order.id} current={order.shipping_status} />
        </span>
        <ChevronDown
          strokeWidth={1.5}
          className={`w-3.5 h-3.5 text-foreground-subtle transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Expanded detail */}
      {open && (
        <div className="px-4 pb-5 space-y-4 bg-surface/40 border-t border-border">

          {/* Customer info */}
          <div className="pt-4">
            <p className="text-[9px] uppercase tracking-[0.3em] text-foreground-subtle mb-2">Khách hàng</p>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-foreground-muted">
                <User strokeWidth={1.5} className="w-3 h-3 shrink-0" />
                <span>{addr?.name}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-foreground-muted">
                <Phone strokeWidth={1.5} className="w-3 h-3 shrink-0" />
                <span>{addr?.phone}</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-foreground-muted">
                <MapPin strokeWidth={1.5} className="w-3 h-3 shrink-0 mt-0.5" />
                <span>{addr?.street}, {addr?.district}, {addr?.city}</span>
              </div>
            </div>
          </div>

          {/* Items */}
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-foreground-subtle mb-2">Sản phẩm đặt</p>
            <div className="space-y-2">
              {items.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="relative w-10 h-[52px] bg-surface shrink-0 overflow-hidden">
                    {item.product?.images?.[0] && (
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs truncate">{item.product?.name}</p>
                    <p className="text-[10px] text-foreground-subtle">
                      {item.size} · {item.color} · SL: {item.quantity}
                    </p>
                  </div>
                  <p className="text-xs tabular-nums text-foreground-muted shrink-0">
                    {formatPrice((item.product?.discount_price ?? item.product?.price ?? 0) * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="flex justify-between items-center pt-3 mt-3 border-t border-border">
              <span className="text-[10px] uppercase tracking-widest text-foreground-subtle">Tổng</span>
              <span className="text-sm tabular-nums">{formatPrice(order.total)}</span>
            </div>
          </div>

        </div>
      )}
    </div>
  )
}
