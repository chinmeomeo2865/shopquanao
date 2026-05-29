import Image from "next/image"
import Link from "next/link"
import { getUserOrders } from "@/services/orders"
import type { CartItem } from "@/types"

function formatPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })
}

const STATUS_CONFIG: Record<string, { label: string; dot: string }> = {
  processing: { label: "Đang xử lý",  dot: "bg-foreground" },
  shipped:    { label: "Đang giao",   dot: "bg-foreground-muted" },
  delivered:  { label: "Đã giao",     dot: "bg-foreground-subtle" },
  cancelled:  { label: "Đã huỷ",      dot: "bg-foreground-subtle" },
}

export default async function OrdersPage() {
  const orders = await getUserOrders()

  return (
    <div className="space-y-6">
      <h2 className="text-base font-light tracking-tight text-foreground-muted">Đơn hàng của tôi</h2>

      {orders.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-sm text-foreground-muted">Bạn chưa có đơn hàng nào.</p>
          <Link href="/shop"
            className="mt-3 inline-block text-[10px] uppercase tracking-widest underline underline-offset-4 text-foreground-subtle hover:text-foreground transition-colors">
            Khám phá sản phẩm
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {orders.map(o => {
            const items: CartItem[] = Array.isArray(o.items) ? o.items : []
            const status = STATUS_CONFIG[o.shipping_status] ?? { label: o.shipping_status, dot: "bg-foreground-subtle" }
            const addr = o.address

            return (
              <div key={o.id} className="border border-border">

                {/* Header */}
                <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-border">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mb-0.5">
                      Đơn hàng #{o.id.slice(0, 8).toUpperCase()}
                    </p>
                    <p className="text-xs text-foreground-muted">{formatDate(o.created_at)}</p>
                  </div>
                  <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                    <p className="text-sm tabular-nums font-medium">{formatPrice(o.total)}</p>
                    <span className="inline-flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                      <span className="text-[10px] uppercase tracking-widest text-foreground-muted">
                        {status.label}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="divide-y divide-border">
                  {items.map((item, i) => {
                    const img = item.product?.images?.[0]
                    const price = item.product?.discount_price ?? item.product?.price ?? 0
                    return (
                      <div key={i} className="flex gap-4 px-5 py-4">
                        {/* Thumbnail */}
                        <Link href={`/shop/${item.product?.slug}`} className="shrink-0">
                          <div className="relative w-16 h-20 bg-surface overflow-hidden">
                            {img ? (
                              <Image
                                src={img}
                                alt={item.product?.name ?? ""}
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            ) : (
                              <div className="absolute inset-0 bg-surface" />
                            )}
                          </div>
                        </Link>

                        {/* Info */}
                        <div className="flex flex-col justify-between min-w-0 flex-1">
                          <div>
                            <Link
                              href={`/shop/${item.product?.slug}`}
                              className="text-sm font-light leading-snug hover:underline underline-offset-2 line-clamp-2"
                            >
                              {item.product?.name}
                            </Link>
                            <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5">
                              {item.size && (
                                <span className="text-[10px] uppercase tracking-widest text-foreground-subtle">
                                  Size {item.size}
                                </span>
                              )}
                              {item.color && (
                                <span className="text-[10px] uppercase tracking-widest text-foreground-subtle">
                                  {item.color}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-end justify-between mt-2">
                            <span className="text-[10px] text-foreground-subtle">
                              x{item.quantity}
                            </span>
                            <span className="text-sm tabular-nums text-foreground-muted">
                              {formatPrice(price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Footer — address + payment */}
                {addr && (
                  <div className="px-5 py-4 border-t border-border bg-surface flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
                    <div className="flex-1">
                      <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mb-1.5">
                        Giao đến
                      </p>
                      <p className="text-xs text-foreground-muted leading-relaxed">
                        {addr.name} · {addr.phone}
                      </p>
                      <p className="text-xs text-foreground-muted leading-relaxed">
                        {addr.street}, {addr.district}, {addr.city}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mb-1.5">
                        Thanh toán
                      </p>
                      <p className="text-xs text-foreground-muted">
                        {o.payment_status === "paid" ? "Đã thanh toán" : "Thanh toán khi nhận hàng"}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
