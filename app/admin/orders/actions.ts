"use server"

import { revalidatePath } from "next/cache"
import { updateOrderStatus } from "@/services/orders"

export async function updateOrderStatusAction(id: string, status: string) {
  await updateOrderStatus(id, status)
  revalidatePath("/admin/orders")
}
