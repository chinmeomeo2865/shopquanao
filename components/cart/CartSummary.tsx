"use client"

import { useState } from "react"
import Link from "next/link"
import { Tag } from "lucide-react"
import { useCartStore } from "@/stores/useCartStore"

function formatPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}

const PROMO_CODES: Record<string, number> = {
  "CHIN10": 0.10,
  "NEWBIE": 0.15,
  "SALE20": 0.20,
}

export function CartSummary() {
  const totalPrice = useCartStore(s => s.totalPrice())
  const [code, setCode]         = useState("")
  const [applied, setApplied]   = useState("")
  const [discount, setDiscount] = useState(0)
  const [error, setError]       = useState("")

  const SHIPPING_THRESHOLD = 500000
  const shipping = totalPrice >= SHIPPING_THRESHOLD ? 0 : 35000
  const discountAmt = Math.round(totalPrice * discount)
  const total = totalPrice - discountAmt + shipping

  const applyCode = () => {
    const pct = PROMO_CODES[code.toUpperCase()]
    if (pct) {
      setApplied(code.toUpperCase())
      setDiscount(pct)
      setError("")
    } else {
      setError("Mã không hợp lệ")
    }
  }

  return (
    <div className="bg-surface p-6 flex flex-col gap-4 sticky top-24">
      <h2 className="text-sm uppercase tracking-[0.2em] mb-1">Tóm tắt đơn hàng</h2>

      {/* Promo code */}
      {!applied ? (
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Tag strokeWidth={1.5} className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-foreground-subtle" />
            <input
              value={code}
              onChange={e => { setCode(e.target.value); setError("") }}
              placeholder="Mã giảm giá"
              className="w-full pl-8 pr-3 h-9 text-xs border border-border bg-background focus:outline-none focus:border-border-focus"
            />
          </div>
          <button
            onClick={applyCode}
            className="h-9 px-4 bg-foreground text-background text-[10px] uppercase tracking-widest hover:bg-primary-hover transition-colors"
          >
            Áp dụng
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between text-xs">
          <span className="text-foreground-muted">Mã: <strong>{applied}</strong> (-{Math.round(discount*100)}%)</span>
          <button onClick={() => { setApplied(""); setDiscount(0); setCode("") }} className="text-foreground-subtle hover:text-foreground underline text-[10px]">
            Xóa
          </button>
        </div>
      )}
      {error && <p className="text-[10px] text-foreground">{error}</p>}

      {/* Lines */}
      <div className="flex flex-col gap-2.5 text-sm border-t border-border pt-4">
        <div className="flex justify-between text-foreground-muted">
          <span>Tạm tính</span>
          <span className="tabular-nums">{formatPrice(totalPrice)}</span>
        </div>
        {discountAmt > 0 && (
          <div className="flex justify-between text-foreground-muted">
            <span>Giảm giá</span>
            <span className="tabular-nums">-{formatPrice(discountAmt)}</span>
          </div>
        )}
        <div className="flex justify-between text-foreground-muted">
          <span>Vận chuyển</span>
          <span className="tabular-nums">{shipping === 0 ? "Miễn phí" : formatPrice(shipping)}</span>
        </div>
        {shipping > 0 && (
          <p className="text-[10px] text-foreground-subtle">
            Mua thêm {formatPrice(SHIPPING_THRESHOLD - totalPrice)} để miễn phí ship
          </p>
        )}
      </div>

      {/* Total */}
      <div className="flex justify-between items-baseline border-t border-border pt-4">
        <span className="text-sm uppercase tracking-[0.15em]">Tổng</span>
        <span className="text-lg font-medium tabular-nums">{formatPrice(total)}</span>
      </div>

      <Link
        href="/checkout"
        className="w-full h-12 flex items-center justify-center bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors mt-1"
      >
        Thanh toán
      </Link>

      <Link
        href="/shop"
        className="text-center text-[10px] uppercase tracking-widest text-foreground-subtle hover:text-foreground transition-colors underline underline-offset-4"
      >
        Tiếp tục mua sắm
      </Link>
    </div>
  )
}
