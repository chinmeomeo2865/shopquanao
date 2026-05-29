"use client"

import { useTransition } from "react"
import { updateOrderStatusAction } from "@/app/admin/orders/actions"

const OPTIONS = [
  { value: "processing", label: "Đang xử lý" },
  { value: "shipped",    label: "Đang giao" },
  { value: "delivered",  label: "Đã giao" },
  { value: "cancelled",  label: "Đã huỷ" },
]

const COLOR: Record<string, string> = {
  processing: "text-foreground",
  shipped:    "text-blue-600",
  delivered:  "text-green-700",
  cancelled:  "text-red-400",
}

export function OrderStatusSelect({ orderId, current }: { orderId: string; current: string }) {
  const [pending, startTransition] = useTransition()

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value
    startTransition(() => { updateOrderStatusAction(orderId, next) })
  }

  return (
    <select
      defaultValue={current}
      onChange={handleChange}
      disabled={pending}
      className={`text-[10px] uppercase tracking-widest bg-transparent border-none outline-none cursor-pointer disabled:opacity-50 ${COLOR[current] ?? "text-foreground-subtle"}`}
    >
      {OPTIONS.map(o => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  )
}
