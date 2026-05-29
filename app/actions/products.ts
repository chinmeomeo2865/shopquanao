"use server"

import { createServerSupabaseClient } from "@/lib/supabase-server"
import type { Product } from "@/types"

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  if (ids.length === 0) return []
  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .in("id", ids)

  if (error || !data) return []
  // Preserve wishlist order
  const map = new Map((data as Product[]).map(p => [p.id, p]))
  return ids.map(id => map.get(id)).filter(Boolean) as Product[]
}
