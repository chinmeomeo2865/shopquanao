"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"
import { createClient, supabaseConfigured } from "@/lib/supabase"
import { getRedirectAfterLogin } from "./actions"

function LoginForm() {
  const router       = useRouter()
  const searchParams = useSearchParams()
  const redirect     = searchParams.get("redirect") ?? "/"

  const [email,    setEmail]    = useState("")
  const [password, setPassword] = useState("")
  const [showPw,   setShowPw]   = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!supabaseConfigured) { setError("Supabase chưa được cấu hình. Xem .env.local.example"); return }
    setLoading(true); setError("")

    const supabase = createClient()
    const { error: authErr } = await supabase.auth.signInWithPassword({ email, password })

    if (authErr) { setError(authErr.message); setLoading(false); return }
    const destination = await getRedirectAfterLogin(redirect)
    router.push(destination)
    router.refresh()
  }

  const handleGoogle = async () => {
    if (!supabaseConfigured) return
    const supabase = createClient()
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/auth/callback?redirect=${redirect}` },
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-5">
      <div className="w-full max-w-sm">
        <Link href="/" className="block text-center font-logo text-2xl font-black tracking-tight italic leading-none mb-12">
          CHIN
        </Link>

        {!supabaseConfigured && (
          <div className="mb-6 p-4 border border-border bg-surface text-xs text-foreground-muted leading-relaxed">
            <strong className="text-foreground block mb-1">Chưa cấu hình Supabase</strong>
            Sao chép <code>.env.local.example</code> → <code>.env.local</code> và điền Supabase URL + Key để bật tính năng đăng nhập.
          </div>
        )}

        <h1 className="text-2xl font-light tracking-tight mb-1">Đăng nhập</h1>
        <p className="text-sm text-foreground-muted mb-8">
          Chưa có tài khoản?{" "}
          <Link href="/auth/register" className="text-foreground underline underline-offset-4 hover:text-foreground-muted transition-colors">
            Đăng ký ngay
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="border-b border-border py-2.5 text-sm bg-transparent focus:outline-none focus:border-border-focus transition-colors placeholder:text-foreground-subtle"
              placeholder="you@example.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">Mật khẩu</label>
              <Link href="/auth/forgot" className="text-[10px] text-foreground-subtle hover:text-foreground underline underline-offset-4">
                Quên mật khẩu?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full border-b border-border py-2.5 pr-9 text-sm bg-transparent focus:outline-none focus:border-border-focus transition-colors placeholder:text-foreground-subtle"
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-foreground-subtle hover:text-foreground">
                {showPw ? <EyeOff strokeWidth={1.5} className="w-4 h-4" /> : <Eye strokeWidth={1.5} className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="h-11 bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors disabled:opacity-50 mt-1"
          >
            {loading ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>

        <div className="flex items-center gap-4 my-6">
          <span className="flex-1 h-px bg-border" />
          <span className="text-[10px] uppercase tracking-widest text-foreground-subtle">hoặc</span>
          <span className="flex-1 h-px bg-border" />
        </div>

        <button
          onClick={handleGoogle}
          className="w-full h-11 border border-border text-sm hover:bg-surface transition-colors flex items-center justify-center gap-3"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Tiếp tục với Google
        </button>

        <div className="mt-10 pt-6 border-t border-border flex items-center justify-center gap-6">
          <Link
            href="/admin/login"
            className="text-[10px] uppercase tracking-widest text-foreground-subtle hover:text-foreground transition-colors"
          >
            Admin Portal
          </Link>
          <span className="w-px h-3 bg-border" />
          <Link
            href="/shipper/login"
            className="text-[10px] uppercase tracking-widest text-foreground-subtle hover:text-foreground transition-colors"
          >
            Shipper Portal
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
