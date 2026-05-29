"use server"

import { revalidatePath } from "next/cache"
import { createAdminClient } from "@/lib/supabase-admin"

const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  processing: ["shipped", "cancelled"],
  shipped:    ["delivered", "cancelled"],
}

export async function updateShippingStatusAction(orderId: string, newStatus: string) {
  // validate transition
  const supabase = createAdminClient()
  const { data: order } = await supabase
    .from("orders")
    .select("shipping_status")
    .eq("id", orderId)
    .single()

  const current = order?.shipping_status ?? ""
  const allowed = ALLOWED_TRANSITIONS[current] ?? []
  if (!allowed.includes(newStatus)) {
    throw new Error(`Không thể chuyển từ ${current} → ${newStatus}`)
  }

  await supabase
    .from("orders")
    .update({ shipping_status: newStatus })
    .eq("id", orderId)

  revalidatePath("/shipper")
}
