import { createServerSupabaseClient } from "@/lib/supabase-server"
import { NextResponse } from "next/server"
import { getRoleRedirect } from "../getRoleRedirect"

export async function GET(request: Request) {
  const url      = new URL(request.url)
  const code     = url.searchParams.get("code")
  const fallback = url.searchParams.get("redirect") ?? "/dashboard"

  if (code) {
    const supabase = await createServerSupabaseClient()
    await supabase.auth.exchangeCodeForSession(code)
  }

  const destination = await getRoleRedirect(fallback)
  return NextResponse.redirect(new URL(destination, request.url))
}
