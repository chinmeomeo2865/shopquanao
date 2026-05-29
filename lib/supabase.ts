// ── Browser client — safe to import in "use client" components ──
import { createBrowserClient } from "@supabase/ssr"

const URL  = process.env.NEXT_PUBLIC_SUPABASE_URL  ?? ""
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""

export const supabaseConfigured = !!(URL && ANON)

export function createClient() {
  if (!supabaseConfigured) throw new Error("SUPABASE_NOT_CONFIGURED")
  return createBrowserClient(URL, ANON)
}
