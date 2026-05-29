import Image from "next/image"
import Link from "next/link"
import {
  getMonthlyRevenue,
  getOrderStatusBreakdown,
  getTopProducts,
  getSummaryStats,
} from "@/services/reports"

function formatPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}

function formatRevenue(n: number) {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B ₫`
  if (n >= 1_000_000)     return `${(n / 1_000_000).toFixed(1)}M ₫`
  if (n >= 1_000)         return `${(n / 1_000).toFixed(0)}K ₫`
  return formatPrice(n)
}

export default async function ReportsPage() {
  const [monthly, statusBreakdown, topProducts, summary] = await Promise.all([
    getMonthlyRevenue(6),
    getOrderStatusBreakdown(),
    getTopProducts(5),
    getSummaryStats(),
  ])

  const maxRevenue = Math.max(...monthly.map(m => m.revenue), 1)

  const SUMMARY = [
    { label: "Tổng doanh thu",      value: formatRevenue(summary.totalRevenue),      note: "tất cả đơn không huỷ" },
    { label: "Giá trị TB mỗi đơn",  value: formatRevenue(summary.avgOrderValue),     note: "average order value" },
    { label: "Đơn đã giao",         value: String(summary.deliveredCount),            note: "đã hoàn thành" },
    { label: "Đơn đã huỷ",          value: String(summary.cancelledCount),            note: "cancelled orders" },
  ]

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-light tracking-tight">Báo cáo & Thống kê</h1>
        <p className="text-sm text-foreground-muted mt-1">Tổng quan hiệu suất kinh doanh</p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {SUMMARY.map(s => (
          <div key={s.label} className="border border-border p-5">
            <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mb-2">{s.label}</p>
            <p className="text-2xl font-light tabular-nums">{s.value}</p>
            <p className="text-xs text-foreground-muted mt-1">{s.note}</p>
          </div>
        ))}
      </div>

      {/* Monthly Revenue Chart */}
      <div className="space-y-4">
        <h2 className="text-sm uppercase tracking-[0.2em]">Doanh thu 6 tháng gần nhất</h2>
        <div className="border border-border p-6">
          <div className="flex items-end gap-3 h-40">
            {monthly.map(m => {
              const pct = maxRevenue > 0 ? (m.revenue / maxRevenue) * 100 : 0
              return (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="w-full flex flex-col justify-end" style={{ height: "120px" }}>
                    <div
                      className="w-full bg-foreground transition-all duration-500 relative"
                      style={{ height: `${Math.max(pct, m.revenue > 0 ? 4 : 0)}%` }}
                    >
                      {m.revenue > 0 && (
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-[10px] text-foreground-muted">
                          {formatRevenue(m.revenue)}
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-foreground-subtle">{m.label}</span>
                  <span className="text-[9px] text-foreground-subtle tabular-nums">{m.orders} đơn</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Order Status Breakdown */}
        <div className="space-y-4">
          <h2 className="text-sm uppercase tracking-[0.2em]">Trạng thái đơn hàng</h2>
          <div className="border border-border p-5 space-y-4">
            {statusBreakdown.length === 0 ? (
              <p className="text-sm text-foreground-muted py-4">Chưa có dữ liệu.</p>
            ) : (
              statusBreakdown.map(s => (
                <div key={s.status} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-foreground-muted">{s.label}</span>
                    <span className="text-xs tabular-nums text-foreground-muted">{s.count} ({s.percentage}%)</span>
                  </div>
                  <div className="h-1.5 bg-surface overflow-hidden">
                    <div
                      className="h-full bg-foreground transition-all duration-500"
                      style={{ width: `${s.percentage}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Top Products */}
        <div className="space-y-4">
          <h2 className="text-sm uppercase tracking-[0.2em]">Top sản phẩm bán chạy</h2>
          <div className="border border-border">
            {topProducts.length === 0 ? (
              <div className="p-5 text-sm text-foreground-muted">Chưa có dữ liệu.</div>
            ) : (
              <div className="divide-y divide-border">
                {topProducts.map((p, i) => (
                  <Link
                    key={p.id}
                    href={`/shop/${p.slug}`}
                    target="_blank"
                    className="flex items-center gap-4 px-4 py-3.5 hover:bg-surface transition-colors"
                  >
                    <span className="text-[10px] uppercase tracking-widest text-foreground-subtle w-4 shrink-0">
                      {i + 1}
                    </span>
                    <div className="relative w-10 h-12 bg-surface shrink-0 overflow-hidden">
                      {p.image ? (
                        <Image src={p.image} alt={p.name} fill sizes="40px" className="object-cover" />
                      ) : (
                        <div className="absolute inset-0 bg-surface-hover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-light truncate">{p.name}</p>
                      <p className="text-[10px] text-foreground-subtle mt-0.5">{p.quantity} đã bán</p>
                    </div>
                    <span className="text-sm tabular-nums text-foreground-muted shrink-0">
                      {formatRevenue(p.revenue)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
