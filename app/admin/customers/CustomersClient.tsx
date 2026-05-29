"use client"

import { useState, useMemo } from "react"
import { Search } from "lucide-react"
import type { CustomerWithStats } from "@/services/users"

function formatPrice(n: number) {
  if (n === 0) return "—"
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M ₫`
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })
}

export function CustomersClient({ customers }: { customers: CustomerWithStats[] }) {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()
    if (!q) return customers
    return customers.filter(c =>
      c.name?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q)
    )
  }, [customers, query])

  return (
    <div className="space-y-5">
      {/* Search */}
      <div className="relative max-w-sm">
        <Search strokeWidth={1.5} className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-foreground-subtle pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Tìm theo tên hoặc email..."
          className="w-full pl-9 pr-4 py-2.5 text-sm border-b border-border bg-transparent focus:outline-none focus:border-foreground transition-colors placeholder:text-foreground-subtle"
        />
      </div>

      {/* Table */}
      <div className="border border-border overflow-x-auto">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-5 py-3 text-[9px] uppercase tracking-widest text-foreground-subtle bg-surface border-b border-border min-w-[560px]">
          <span>Khách hàng</span>
          <span>Ngày đăng ký</span>
          <span className="text-right">Số đơn</span>
          <span className="text-right">Tổng chi tiêu</span>
        </div>

        {filtered.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-foreground-muted">
            {query ? "Không tìm thấy kết quả." : "Chưa có khách hàng nào."}
          </div>
        ) : (
          <div className="min-w-[560px] divide-y divide-border">
            {filtered.map(c => (
              <div key={c.id} className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-5 py-4 items-center hover:bg-surface transition-colors">
                <div className="min-w-0">
                  <p className="text-sm font-light truncate">{c.name || "—"}</p>
                  <p className="text-xs text-foreground-muted truncate">{c.email}</p>
                </div>
                <span className="text-xs text-foreground-muted">{formatDate(c.created_at)}</span>
                <span className="text-sm tabular-nums text-right">
                  {c.orderCount > 0 ? c.orderCount : <span className="text-foreground-subtle">0</span>}
                </span>
                <span className="text-sm tabular-nums text-right text-foreground-muted">
                  {formatPrice(c.totalSpent)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-foreground-subtle">{filtered.length} khách hàng{query && ` (lọc từ ${customers.length})`}</p>
    </div>
  )
}
