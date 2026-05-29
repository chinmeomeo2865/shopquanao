// ── Admin client — ONLY use in Server Components & Route Handlers ──
// Uses service_role key → bypasses RLS → full DB access
import { createClient } from "@supabase/supabase-js"

export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? ""
  if (!url || !key) throw new Error("SUPABASE_NOT_CONFIGURED")
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } })
}
