import { getAllOrders } from "@/services/orders"
import { AdminOrderCard } from "@/components/admin/AdminOrderCard"

export default async function AdminOrdersPage() {
  const orders = await getAllOrders()

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-light tracking-tight">Đơn hàng</h1>

      {orders.length === 0 ? (
        <div className="border border-border p-12 text-center">
          <p className="text-sm text-foreground-muted">Chưa có đơn hàng nào.</p>
        </div>
      ) : (
        <div className="border border-border overflow-x-auto">
          <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-4 py-2.5 text-[9px] uppercase tracking-widest text-foreground-subtle bg-surface min-w-[560px]">
            <span>Đơn hàng</span><span>Ngày</span><span>Tổng</span><span>Trạng thái</span><span />
          </div>
          <div className="min-w-[560px]">
            {orders.map(o => <AdminOrderCard key={o.id} order={o} />)}
          </div>
        </div>
      )}

      <p className="text-xs text-foreground-subtle">{orders.length} đơn hàng</p>
    </div>
  )
}
