"use client"

import { useEffect, useState } from "react"
import type { User } from "@supabase/supabase-js"
import { createClient, supabaseConfigured } from "@/lib/supabase"

export function useAuth() {
  const [user,    setUser]    = useState<User | null>(null)
  const [role,    setRole]    = useState<string>("user")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabaseConfigured) { setLoading(false); return }

    const supabase = createClient()

    const fetchRole = async (uid: string) => {
      const { data } = await supabase.from("users").select("role").eq("id", uid).single()
      setRole(data?.role ?? "user")
    }

    supabase.auth.getSession().then(({ data }) => {
      const u = data.session?.user ?? null
      setUser(u)
      if (u) fetchRole(u.id)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user ?? null
      setUser(u)
      if (u) fetchRole(u.id)
      else setRole("user")
    })

    return () => subscription.unsubscribe()
  }, [])

  const dashboardHref = role === "admin" ? "/admin" : role === "shipper" ? "/shipper" : "/dashboard"

  return { user, role, loading, dashboardHref }
}
