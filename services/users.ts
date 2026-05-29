import type { User } from "@/types"

export interface UserRow extends Omit<User, "role"> {
  role: string
  created_at: string
}

export interface CustomerWithStats extends UserRow {
  orderCount: number
  totalSpent: number
}

export async function getAllCustomers(): Promise<CustomerWithStats[]> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()

  const [usersRes, ordersRes] = await Promise.all([
    supabase.from("users").select("*").eq("role", "user").order("created_at", { ascending: false }),
    supabase.from("orders").select("user_id, total"),
  ])

  const users = (usersRes.data ?? []) as UserRow[]
  const orders = (ordersRes.data ?? []) as { user_id: string; total: number }[]

  const statsMap = new Map<string, { count: number; total: number }>()
  for (const o of orders) {
    const s = statsMap.get(o.user_id) ?? { count: 0, total: 0 }
    statsMap.set(o.user_id, { count: s.count + 1, total: s.total + (o.total ?? 0) })
  }

  return users.map(u => ({
    ...u,
    orderCount: statsMap.get(u.id)?.count ?? 0,
    totalSpent: statsMap.get(u.id)?.total ?? 0,
  }))
}

export async function getAllStaff(): Promise<UserRow[]> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()
  const { data } = await supabase
    .from("users")
    .select("*")
    .in("role", ["admin", "shipper"])
    .order("role")
  return (data ?? []) as UserRow[]
}

export async function findUserByEmail(email: string): Promise<UserRow | null> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()
  const { data } = await supabase
    .from("users")
    .select("*")
    .ilike("email", email.trim())
    .single()
  return data ?? null
}

export async function setUserRole(userId: string, role: "user" | "admin" | "shipper"): Promise<void> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()
  const { error } = await supabase.from("users").update({ role }).eq("id", userId)
  if (error) throw new Error(error.message)
}
