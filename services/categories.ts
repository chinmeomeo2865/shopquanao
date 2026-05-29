import type { Product } from "@/types"

export interface CategoryInfo {
  slug: string
  label: string
  productCount: number
  onSaleCount: number
  featuredCount: number
  totalStock: number
}

function toLabel(slug: string) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())
}

export async function getCategories(): Promise<CategoryInfo[]> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()
  const { data } = await supabase.from("products").select("category, discount_price, featured, stock")
  if (!data) return []

  const map = new Map<string, CategoryInfo>()
  for (const p of data as Pick<Product, "category" | "discount_price" | "featured" | "stock">[]) {
    const cat = p.category ?? "uncategorized"
    const existing = map.get(cat) ?? {
      slug: cat,
      label: toLabel(cat),
      productCount: 0,
      onSaleCount: 0,
      featuredCount: 0,
      totalStock: 0,
    }
    existing.productCount += 1
    if (p.discount_price) existing.onSaleCount += 1
    if (p.featured)       existing.featuredCount += 1
    existing.totalStock  += p.stock ?? 0
    map.set(cat, existing)
  }

  return Array.from(map.values()).sort((a, b) => b.productCount - a.productCount)
}

export async function renameCategory(from: string, to: string): Promise<void> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()
  const { error } = await supabase.from("products").update({ category: to.trim() }).eq("category", from)
  if (error) throw new Error(error.message)
}
