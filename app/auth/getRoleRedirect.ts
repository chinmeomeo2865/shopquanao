import { createServerSupabaseClient } from "@/lib/supabase-server"

export async function getRoleRedirect(fallback = "/dashboard"): Promise<string> {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return "/auth/login"

  const { data: profile } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single()

  if (profile?.role === "admin")   return "/admin"
  if (profile?.role === "shipper") return "/shipper"
  return fallback
}
