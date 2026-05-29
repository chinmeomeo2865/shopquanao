import { createServerSupabaseClient } from "@/lib/supabase-server"
import type { Product, Review } from "@/types"

export interface ProductFilters {
  category?: string
  gender?: string
  size?: string
  minPrice?: number
  maxPrice?: number
  sale?: boolean
  q?: string
  sort?: string
  featured?: boolean
  limit?: number
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const supabase = await createServerSupabaseClient()

  let query = supabase.from("products").select("*")

  if (filters.category)              query = query.eq("category", filters.category)
  if (filters.gender)                query = query.eq("gender", filters.gender)
  if (filters.featured !== undefined) query = query.eq("featured", filters.featured)
  if (filters.minPrice !== undefined) query = query.gte("price", filters.minPrice)
  if (filters.maxPrice !== undefined) query = query.lte("price", filters.maxPrice)
  if (filters.sale)                  query = query.not("discount_price", "is", null)
  if (filters.q) {
    query = query.or(`name.ilike.%${filters.q}%,description.ilike.%${filters.q}%`)
  }
  if (filters.size) {
    query = query.contains("sizes", [filters.size])
  }

  switch (filters.sort) {
    case "price-asc":  query = query.order("price", { ascending: true });  break
    case "price-desc": query = query.order("price", { ascending: false }); break
    case "newest":     query = query.order("created_at", { ascending: false }); break
    default:           query = query.order("created_at", { ascending: false })
  }

  if (filters.limit) query = query.limit(filters.limit)

  const { data, error } = await query
  if (error) throw new Error(error.message)
  return (data ?? []) as Product[]
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .single()

  if (error || !data) return undefined
  return data as Product
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("category", product.category)
    .neq("id", product.id)
    .limit(limit)

  if (error) return []
  return (data ?? []) as Product[]
}

export async function getProductReviews(productId: string): Promise<Review[]> {
  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase
    .from("reviews")
    .select("*, users(name, avatar)")
    .eq("product_id", productId)
    .order("created_at", { ascending: false })

  if (error) return []

  return (data ?? []).map((r: Record<string, unknown>) => ({
    ...r,
    user: r.users as Pick<{ name: string; avatar?: string }, "name" | "avatar"> | undefined,
  })) as Review[]
}

export async function deleteProduct(id: string): Promise<void> {
  const supabase = await createServerSupabaseClient()
  const { error } = await supabase.from("products").delete().eq("id", id)
  if (error) throw new Error(error.message)
}

export async function getProductCount(): Promise<number> {
  const supabase = await createServerSupabaseClient()
  const { count, error } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })

  if (error) return 0
  return count ?? 0
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single()

  if (error || !data) return undefined
  return data as Product
}

export interface ProductFormData {
  name: string
  slug: string
  description?: string
  price: number
  discount_price?: number
  category: string
  images: string[]
  sizes: string[]
  colors: string[]
  stock: number
  brand?: string
  gender?: "male" | "female" | "unisex"
  featured: boolean
}

export async function createProduct(data: ProductFormData): Promise<Product> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()
  const { data: product, error } = await supabase
    .from("products")
    .insert(data)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return product as Product
}

export async function updateProduct(id: string, data: Partial<ProductFormData>): Promise<Product> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()
  const { data: product, error } = await supabase
    .from("products")
    .update(data)
    .eq("id", id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return product as Product
}
