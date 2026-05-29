"use client"

import { useState, useTransition } from "react"
import { updateShippingStatusAction } from "./actions"
import type { Order } from "@/types"
import { Package, Truck, CheckCircle, XCircle, MapPin, Phone, User } from "lucide-react"

const TABS = [
  { key: "processing", label: "Đơn mới",      color: "text-foreground" },
  { key: "shipped",    label: "Đang giao",     color: "text-blue-600" },
  { key: "delivered",  label: "Đã giao",       color: "text-green-700" },
  { key: "cancelled",  label: "Đã huỷ",        color: "text-red-400" },
  { key: "all",        label: "Tất cả",        color: "text-foreground-muted" },
]

function formatPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; cls: string; icon: React.ReactNode }> = {
    processing: { label: "Đơn mới",    cls: "border-border text-foreground",        icon: <Package     className="w-3 h-3" strokeWidth={1.5} /> },
    shipped:    { label: "Đang giao",  cls: "border-blue-200 text-blue-600",        icon: <Truck       className="w-3 h-3" strokeWidth={1.5} /> },
    delivered:  { label: "Đã giao",   cls: "border-green-200 text-green-700",      icon: <CheckCircle className="w-3 h-3" strokeWidth={1.5} /> },
    cancelled:  { label: "Đã huỷ",    cls: "border-red-200 text-red-400",          icon: <XCircle     className="w-3 h-3" strokeWidth={1.5} /> },
  }
  const s = map[status] ?? { label: status, cls: "border-border text-foreground-muted", icon: null }
  return (
    <span className={`inline-flex items-center gap-1 border px-2 py-0.5 text-[9px] uppercase tracking-widest ${s.cls}`}>
      {s.icon}{s.label}
    </span>
  )
}

function ActionButtons({ order, onUpdate }: { order: Order; onUpdate: (id: string, status: string) => void }) {
  const [pending, startTransition] = useTransition()

  const btn = (label: string, status: string, style: string) => (
    <button
      key={status}
      disabled={pending}
      onClick={() => startTransition(() => onUpdate(order.id, status))}
      className={`h-7 px-3 text-[9px] uppercase tracking-widest border transition-colors disabled:opacity-40 ${style}`}
    >
      {label}
    </button>
  )

  if (order.shipping_status === "processing") return (
    <div className="flex gap-2">
      {btn("Nhận đơn",  "shipped",   "border-foreground bg-foreground text-background hover:bg-primary-hover")}
      {btn("Huỷ đơn",   "cancelled", "border-border text-foreground-muted hover:border-foreground")}
    </div>
  )

  if (order.shipping_status === "shipped") return (
    <div className="flex gap-2">
      {btn("Đã giao",  "delivered", "border-green-600 bg-green-600 text-white hover:bg-green-700")}
      {btn("Huỷ đơn",  "cancelled", "border-border text-foreground-muted hover:border-foreground")}
    </div>
  )

  return null
}

export function ShipperClient({ initialOrders }: { initialOrders: Order[] }) {
  const [tab, setTab]       = useState("processing")
  const [orders, setOrders] = useState(initialOrders)

  const filtered = tab === "all" ? orders : orders.filter(o => o.shipping_status === tab)

  const countOf = (key: string) =>
    key === "all" ? orders.length : orders.filter(o => o.shipping_status === key).length

  async function handleUpdate(id: string, status: string) {
    await updateShippingStatusAction(id, status)
    setOrders(prev => prev.map(o => o.id === id ? { ...o, shipping_status: status as Order["shipping_status"] } : o))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-2xl font-light tracking-tight">Đơn hàng giao nhận</h1>
        <p className="text-xs text-foreground-subtle pt-1">{orders.length} tổng đơn</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-0 border-b border-border">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2.5 text-[10px] uppercase tracking-widest transition-colors border-b-2 -mb-px ${
              tab === t.key
                ? "border-foreground text-foreground"
                : "border-transparent text-foreground-subtle hover:text-foreground"
            }`}
          >
            {t.label}
            {countOf(t.key) > 0 && (
              <span className="ml-1.5 text-[9px] bg-surface px-1.5 py-0.5">{countOf(t.key)}</span>
            )}
          </button>
        ))}
      </div>

      {/* Order list */}
      {filtered.length === 0 ? (
        <div className="border border-border p-12 text-center">
          <p className="text-sm text-foreground-muted">Không có đơn hàng nào.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(o => {
            const addr    = o.address
            const items   = Array.isArray(o.items) ? o.items.length : 0
            return (
              <div key={o.id} className="border border-border p-4 hover:bg-surface/50 transition-colors">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  {/* Order info */}
                  <div className="space-y-2 min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">#{o.id.slice(0, 8).toUpperCase()}</span>
                      <StatusBadge status={o.shipping_status} />
                      <span className="text-[10px] text-foreground-subtle">{formatDate(o.created_at)}</span>
                    </div>

                    {/* Address */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-foreground-muted">
                        <User strokeWidth={1.5} className="w-3 h-3 shrink-0" />
                        <span>{addr?.name}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-foreground-muted">
                        <Phone strokeWidth={1.5} className="w-3 h-3 shrink-0" />
                        <span>{addr?.phone}</span>
                      </div>
                      <div className="flex items-start gap-1.5 text-xs text-foreground-muted">
                        <MapPin strokeWidth={1.5} className="w-3 h-3 shrink-0 mt-0.5" />
                        <span>{addr?.street}, {addr?.district}, {addr?.city}</span>
                      </div>
                    </div>

                    <p className="text-[10px] text-foreground-subtle">
                      {items} sản phẩm · {formatPrice(o.total)}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="shrink-0 self-center">
                    <ActionButtons order={o} onUpdate={handleUpdate} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
