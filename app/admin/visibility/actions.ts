"use server"

import { revalidatePath } from "next/cache"
import { createAdminClient } from "@/lib/supabase-admin"

export async function toggleFeaturedAction(id: string, featured: boolean) {
  const supabase = createAdminClient()
  const { error } = await supabase.from("products").update({ featured }).eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/admin/visibility")
  revalidatePath("/")
}

export async function toggleStockAction(id: string, currentStock: number) {
  const supabase = createAdminClient()
  // Toggle: if currently 0 (hidden), restore to 10; if > 0, set to 0 (out of stock)
  const newStock = currentStock === 0 ? 10 : 0
  const { error } = await supabase.from("products").update({ stock: newStock }).eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/admin/visibility")
  revalidatePath("/shop")
}

export async function batchFeaturedAction(category: string, featured: boolean) {
  const supabase = createAdminClient()
  const { error } = await supabase.from("products").update({ featured }).eq("category", category)
  if (error) throw new Error(error.message)
  revalidatePath("/admin/visibility")
  revalidatePath("/")
}
