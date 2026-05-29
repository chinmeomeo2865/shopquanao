"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"
import { createClient, supabaseConfigured } from "@/lib/supabase"

export default function RegisterPage() {
  const router = useRouter()
  const [name,     setName]     = useState("")
  const [email,    setEmail]    = useState("")
  const [password, setPassword] = useState("")
  const [confirm,  setConfirm]  = useState("")
  const [showPw,   setShowPw]   = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirm) { setError("Mật khẩu không khớp"); return }
    if (password.length < 6)  { setError("Mật khẩu phải có ít nhất 6 ký tự"); return }

    if (!supabaseConfigured) { setError("Supabase chưa được cấu hình. Xem .env.local.example"); return }
    setLoading(true); setError("")
    const supabase = createClient()

    const { error: authErr } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    })

    if (authErr) { setError(authErr.message); setLoading(false); return }
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-5">
      <div className="w-full max-w-sm">
        <Link href="/" className="block text-center font-logo text-2xl font-black tracking-tight italic leading-none mb-12">CHIN</Link>

        <h1 className="text-2xl font-light tracking-tight mb-1">Tạo tài khoản</h1>
        <p className="text-sm text-foreground-muted mb-8">
          Đã có tài khoản?{" "}
          <Link href="/auth/login" className="text-foreground underline underline-offset-4 hover:text-foreground-muted transition-colors">
            Đăng nhập
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {[
            { label: "Họ tên", type: "text", value: name, set: setName, placeholder: "Nguyễn Văn A" },
            { label: "Email", type: "email", value: email, set: setEmail, placeholder: "you@example.com" },
          ].map(f => (
            <div key={f.label} className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">{f.label}</label>
              <input type={f.type} value={f.value} onChange={e => f.set(e.target.value)} required placeholder={f.placeholder}
                className="border-b border-border py-2.5 text-sm bg-transparent focus:outline-none focus:border-border-focus transition-colors placeholder:text-foreground-subtle" />
            </div>
          ))}

          {[
            { label: "Mật khẩu", value: password, set: setPassword },
            { label: "Nhập lại mật khẩu", value: confirm, set: setConfirm },
          ].map((f, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">{f.label}</label>
              <div className="relative">
                <input type={showPw ? "text" : "password"} value={f.value} onChange={e => f.set(e.target.value)} required placeholder="••••••••"
                  className="w-full border-b border-border py-2.5 pr-9 text-sm bg-transparent focus:outline-none focus:border-border-focus transition-colors placeholder:text-foreground-subtle" />
                {i === 0 && (
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-0 top-1/2 -translate-y-1/2 text-foreground-subtle hover:text-foreground">
                    {showPw ? <EyeOff strokeWidth={1.5} className="w-4 h-4" /> : <Eye strokeWidth={1.5} className="w-4 h-4" />}
                  </button>
                )}
              </div>
            </div>
          ))}

          {error && <p className="text-xs text-red-500">{error}</p>}

          <button type="submit" disabled={loading}
            className="h-11 bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors disabled:opacity-50 mt-1">
            {loading ? "Đang tạo tài khoản..." : "Tạo tài khoản"}
          </button>
        </form>

        <p className="text-[10px] text-foreground-subtle text-center mt-6 leading-relaxed">
          Bằng cách đăng ký, bạn đồng ý với{" "}
          <Link href="/terms" className="underline underline-offset-4">Điều khoản dịch vụ</Link>{" "}và{" "}
          <Link href="/privacy" className="underline underline-offset-4">Chính sách bảo mật</Link>.
        </p>
      </div>
    </div>
  )
}
