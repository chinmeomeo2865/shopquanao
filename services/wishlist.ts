import { createServerSupabaseClient } from "@/lib/supabase-server"
import type { Product } from "@/types"

export async function getWishlist(userId: string): Promise<Product[]> {
  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase
    .from("wishlist")
    .select("product_id, products(*)")
    .eq("user_id", userId)

  if (error || !data) return []
  return data
    .map((row: Record<string, unknown>) => row.products)
    .filter(Boolean) as Product[]
}

export async function getWishlistCount(userId: string): Promise<number> {
  const supabase = await createServerSupabaseClient()
  const { count, error } = await supabase
    .from("wishlist")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId)

  if (error) return 0
  return count ?? 0
}

export async function toggleWishlist(userId: string, productId: string): Promise<boolean> {
  const supabase = await createServerSupabaseClient()

  const { data: existing } = await supabase
    .from("wishlist")
    .select("id")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .single()

  if (existing) {
    await supabase.from("wishlist").delete().eq("user_id", userId).eq("product_id", productId)
    return false
  } else {
    await supabase.from("wishlist").insert({ user_id: userId, product_id: productId })
    return true
  }
}
