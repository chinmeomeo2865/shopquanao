"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Truck } from "lucide-react"
import { createClient, supabaseConfigured } from "@/lib/supabase"

export default function ShipperLoginPage() {
  const router = useRouter()

  const [email,    setEmail]    = useState("")
  const [password, setPassword] = useState("")
  const [showPw,   setShowPw]   = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!supabaseConfigured) { setError("Supabase chưa được cấu hình."); return }
    setLoading(true); setError("")

    const supabase = createClient()

    const { data: { user }, error: authErr } = await supabase.auth.signInWithPassword({ email, password })

    if (authErr || !user) {
      setError("Email hoặc mật khẩu không đúng.")
      setLoading(false)
      return
    }

    // Kiểm tra role shipper hoặc admin
    const { data: profile } = await supabase
      .from("users")
      .select("role")
      .eq("id", user.id)
      .single()

    const role = profile?.role
    if (role !== "shipper" && role !== "admin") {
      await supabase.auth.signOut()
      setError("Tài khoản này không có quyền truy cập shipper.")
      setLoading(false)
      return
    }

    router.push("/shipper")
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-5">
      <div className="w-full max-w-sm">

        {/* Logo + badge */}
        <div className="text-center mb-12">
          <span className="font-logo text-3xl font-black italic text-white leading-none tracking-tight">
            CHIN
          </span>
          <div className="flex items-center justify-center gap-1.5 mt-3">
            <Truck strokeWidth={1.5} className="w-3.5 h-3.5 text-white/40" />
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/40">Shipper Portal</span>
          </div>
        </div>

        <h1 className="text-xl font-light tracking-tight text-white mb-8">Đăng nhập giao hàng</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/40">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="shipper@example.com"
              className="border-b border-white/20 py-2.5 text-sm bg-transparent text-white focus:outline-none focus:border-white/60 transition-colors placeholder:text-white/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/40">Mật khẩu</label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full border-b border-white/20 py-2.5 pr-9 text-sm bg-transparent text-white focus:outline-none focus:border-white/60 transition-colors placeholder:text-white/20"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
              >
                {showPw ? <EyeOff strokeWidth={1.5} className="w-4 h-4" /> : <Eye strokeWidth={1.5} className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 px-3 py-2.5">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="h-11 bg-white text-[#0D0D0D] text-[10px] uppercase tracking-[0.22em] hover:bg-white/90 transition-colors disabled:opacity-40 mt-1"
          >
            {loading ? "Đang xác thực..." : "Đăng nhập"}
          </button>
        </form>

        <p className="text-center text-[10px] text-white/20 mt-10">
          Chỉ dành cho đội ngũ giao hàng CHIN
        </p>
      </div>
    </div>
  )
}
