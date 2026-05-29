import { createServerSupabaseClient } from "@/lib/supabase-server"
import type { CartItem, Order, ShippingAddress } from "@/types"

export async function createOrder(params: {
  items: CartItem[]
  total: number
  address: ShippingAddress
  stripePaymentId?: string
}): Promise<Order> {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthenticated")

  const { data, error } = await supabase
    .from("orders")
    .insert({
      user_id: user.id,
      items: params.items,
      total: params.total,
      address: params.address,
      stripe_payment_id: params.stripePaymentId ?? null,
      payment_status: params.stripePaymentId ? "paid" : "pending",
      shipping_status: "processing",
    })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data as Order
}

export async function getUserOrders(): Promise<Order[]> {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  if (error) return []
  return (data ?? []) as Order[]
}

export async function getAllOrders(): Promise<Order[]> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) return []
  return (data ?? []) as Order[]
}

export async function updateOrderStatus(id: string, shippingStatus: string): Promise<void> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()
  await supabase.from("orders").update({ shipping_status: shippingStatus }).eq("id", id)
}

export async function getShipperOrders(): Promise<Order[]> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .in("shipping_status", ["processing", "shipped", "delivered", "cancelled"])
    .order("created_at", { ascending: false })
    .limit(100)

  if (error) return []
  return (data ?? []) as Order[]
}

export async function getOrderById(id: string): Promise<Order | undefined> {
  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("id", id)
    .single()

  if (error || !data) return undefined
  return data as Order
}

export interface AdminStats {
  monthRevenue: number
  totalOrders: number
  customerCount: number
  recentOrders: (Order & { userName?: string })[]
}

export async function getAdminStats(): Promise<AdminStats> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()

  const now = new Date()
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

  const [ordersRes, monthOrdersRes, customersRes, recentRes] = await Promise.all([
    // Total order count
    supabase.from("orders").select("*", { count: "exact", head: true }),

    // This month's orders (not cancelled) for revenue
    supabase
      .from("orders")
      .select("total")
      .gte("created_at", monthStart)
      .neq("shipping_status", "cancelled"),

    // Distinct customers (users with role 'user')
    supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .eq("role", "user"),

    // 5 most recent orders with user info
    supabase
      .from("orders")
      .select("*, users(name)")
      .order("created_at", { ascending: false })
      .limit(5),
  ])

  const monthRevenue = (monthOrdersRes.data ?? []).reduce(
    (sum: number, o: { total: number }) => sum + (o.total ?? 0), 0
  )

  const recentOrders = (recentRes.data ?? []).map((o: unknown) => {
    const row = o as Order & { users?: { name?: string } | null }
    return { ...row, userName: row.users?.name ?? "—" }
  })

  return {
    monthRevenue,
    totalOrders: ordersRes.count ?? 0,
    customerCount: customersRes.count ?? 0,
    recentOrders,
  }
}
