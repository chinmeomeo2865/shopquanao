"use server"

import { revalidatePath } from "next/cache"
import { createAdminClient } from "@/lib/supabase-admin"

export async function removeDiscountAction(id: string) {
  const supabase = createAdminClient()
  const { error } = await supabase.from("products").update({ discount_price: null }).eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/admin/promotions")
  revalidatePath("/shop")
}

export async function applyDiscountAction(id: string, discountPrice: number) {
  const supabase = createAdminClient()
  const { error } = await supabase.from("products").update({ discount_price: discountPrice }).eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/admin/promotions")
  revalidatePath("/shop")
}

export async function applyBulkDiscountAction(category: string, percent: number) {
  if (percent <= 0 || percent >= 100) throw new Error("Phần trăm phải từ 1–99.")
  const supabase = createAdminClient()
  const { data, error } = await supabase.from("products").select("id, price").eq("category", category)
  if (error || !data) throw new Error("Không lấy được sản phẩm.")

  const updates = data.map((p: { id: string; price: number }) => ({
    id: p.id,
    discount_price: Math.round(p.price * (1 - percent / 100)),
  }))

  for (const u of updates) {
    await supabase.from("products").update({ discount_price: u.discount_price }).eq("id", u.id)
  }

  revalidatePath("/admin/promotions")
  revalidatePath("/shop")
  return { count: updates.length }
}

export async function removeAllDiscountsAction(category: string) {
  const supabase = createAdminClient()
  const { error } = await supabase.from("products").update({ discount_price: null }).eq("category", category)
  if (error) throw new Error(error.message)
  revalidatePath("/admin/promotions")
  revalidatePath("/shop")
}
