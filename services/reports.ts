import type { CartItem } from "@/types"

export interface MonthlyRevenue {
  month: string
  label: string
  revenue: number
  orders: number
}

export interface StatusBreakdown {
  status: string
  label: string
  count: number
  percentage: number
}

export interface TopProduct {
  id: string
  name: string
  slug: string
  image: string
  quantity: number
  revenue: number
}

const STATUS_LABELS: Record<string, string> = {
  processing: "Đang xử lý",
  shipped:    "Đang giao",
  delivered:  "Đã giao",
  cancelled:  "Đã huỷ",
}

export async function getMonthlyRevenue(months = 6): Promise<MonthlyRevenue[]> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()

  const since = new Date()
  since.setMonth(since.getMonth() - months + 1)
  since.setDate(1)
  since.setHours(0, 0, 0, 0)

  const { data } = await supabase
    .from("orders")
    .select("total, created_at, shipping_status")
    .gte("created_at", since.toISOString())
    .neq("shipping_status", "cancelled")

  // Build month buckets (oldest → newest)
  const result: MonthlyRevenue[] = []
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date()
    d.setMonth(d.getMonth() - i)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`
    result.push({ month: key, label: `T${d.getMonth() + 1}`, revenue: 0, orders: 0 })
  }

  for (const o of (data ?? [])) {
    const d = new Date(o.created_at)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`
    const entry = result.find(r => r.month === key)
    if (entry) { entry.revenue += o.total ?? 0; entry.orders += 1 }
  }

  return result
}

export async function getOrderStatusBreakdown(): Promise<StatusBreakdown[]> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()

  const { data } = await supabase.from("orders").select("shipping_status")
  const counts: Record<string, number> = {}
  const total = (data ?? []).length

  for (const o of (data ?? [])) {
    counts[o.shipping_status] = (counts[o.shipping_status] ?? 0) + 1
  }

  return Object.entries(counts)
    .map(([status, count]) => ({
      status,
      label: STATUS_LABELS[status] ?? status,
      count,
      percentage: total > 0 ? Math.round((count / total) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count)
}

export async function getTopProducts(limit = 5): Promise<TopProduct[]> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()

  const { data } = await supabase
    .from("orders")
    .select("items")
    .neq("shipping_status", "cancelled")

  const productMap = new Map<string, TopProduct>()

  for (const order of (data ?? [])) {
    const items: CartItem[] = Array.isArray(order.items) ? order.items : []
    for (const item of items) {
      if (!item.product?.id) continue
      const revenue = (item.product.discount_price ?? item.product.price) * item.quantity
      const existing = productMap.get(item.product.id)
      if (existing) {
        existing.quantity += item.quantity
        existing.revenue += revenue
      } else {
        productMap.set(item.product.id, {
          id: item.product.id,
          name: item.product.name,
          slug: item.product.slug,
          image: item.product.images?.[0] ?? "",
          quantity: item.quantity,
          revenue,
        })
      }
    }
  }

  return Array.from(productMap.values())
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit)
}

export async function getSummaryStats(): Promise<{
  totalRevenue: number
  avgOrderValue: number
  deliveredCount: number
  cancelledCount: number
}> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()

  const { data } = await supabase.from("orders").select("total, shipping_status")
  const orders = data ?? []

  const totalRevenue   = orders.filter(o => o.shipping_status !== "cancelled").reduce((s, o) => s + (o.total ?? 0), 0)
  const validOrders    = orders.filter(o => o.shipping_status !== "cancelled")
  const deliveredCount = orders.filter(o => o.shipping_status === "delivered").length
  const cancelledCount = orders.filter(o => o.shipping_status === "cancelled").length

  return {
    totalRevenue,
    avgOrderValue: validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0,
    deliveredCount,
    cancelledCount,
  }
}
