import Link from "next/link"
import { getProductCount } from "@/services/products"
import { getAdminStats } from "@/services/orders"

function formatPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}

function formatRevenue(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M ₫`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K ₫`
  return formatPrice(n)
}

const STATUS_LABEL: Record<string, { label: string; cls: string }> = {
  processing: { label: "Chờ xử lý",  cls: "text-foreground" },
  shipped:    { label: "Đang giao",  cls: "text-foreground-muted" },
  delivered:  { label: "Đã giao",    cls: "text-foreground-subtle" },
  cancelled:  { label: "Đã huỷ",     cls: "text-foreground-subtle" },
}

export default async function AdminPage() {
  const [productCount, stats] = await Promise.all([
    getProductCount(),
    getAdminStats(),
  ])

  const STATS = [
    { label: "Doanh thu tháng",  value: formatRevenue(stats.monthRevenue), note: "tháng này" },
    { label: "Tổng đơn hàng",    value: String(stats.totalOrders),         note: "tất cả thời gian" },
    { label: "Sản phẩm",         value: String(productCount),              note: "" },
    { label: "Khách hàng",       value: String(stats.customerCount),       note: "đã đăng ký" },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-light tracking-tight">Dashboard</h1>
        <p className="text-sm text-foreground-muted mt-1">Tổng quan hoạt động kinh doanh</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map(s => (
          <div key={s.label} className="border border-border p-5">
            <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mb-2">{s.label}</p>
            <p className="text-2xl font-light tabular-nums">{s.value}</p>
            {s.note && (
              <p className="text-xs text-foreground-muted mt-1">{s.note}</p>
            )}
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm uppercase tracking-[0.2em]">Đơn hàng gần đây</h2>
          <Link
            href="/admin/orders"
            className="text-[10px] uppercase tracking-widest text-foreground-muted hover:text-foreground underline underline-offset-4 transition-colors"
          >
            Xem tất cả
          </Link>
        </div>

        {stats.recentOrders.length === 0 ? (
          <div className="border border-border p-10 text-center">
            <p className="text-sm text-foreground-muted">Chưa có đơn hàng nào.</p>
          </div>
        ) : (
          <div className="border border-border divide-y divide-border overflow-x-auto">
            <div className="grid grid-cols-4 gap-4 px-4 py-2.5 text-[9px] uppercase tracking-widest text-foreground-subtle bg-surface min-w-[480px]">
              <span>Mã đơn</span>
              <span>Khách hàng</span>
              <span>Tổng</span>
              <span>Trạng thái</span>
            </div>
            <div className="min-w-[480px]">
              {stats.recentOrders.map(o => {
                const s = STATUS_LABEL[o.shipping_status] ?? { label: o.shipping_status, cls: "text-foreground-subtle" }
                const shortId = o.id.slice(0, 8).toUpperCase()
                return (
                  <div
                    key={o.id}
                    className="grid grid-cols-4 gap-4 px-4 py-3.5 items-center hover:bg-surface transition-colors"
                  >
                    <span className="font-medium text-xs tabular-nums">#{shortId}</span>
                    <span className="text-foreground-muted text-xs truncate">{o.userName ?? o.address?.name ?? "—"}</span>
                    <span className="tabular-nums text-xs">{formatPrice(o.total)}</span>
                    <span className={`text-[10px] uppercase tracking-widest ${s.cls}`}>{s.label}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
