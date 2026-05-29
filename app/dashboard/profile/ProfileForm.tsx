"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase"

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">{label}</label>
      <input {...props}
        className="border-b border-border py-2.5 text-sm bg-transparent focus:outline-none focus:border-foreground transition-colors placeholder:text-foreground-subtle disabled:text-foreground-muted disabled:cursor-not-allowed" />
    </div>
  )
}

interface Props {
  defaultName: string
  email: string
  userId: string
}

export function ProfileForm({ defaultName, email, userId }: Props) {
  const [name,   setName]   = useState(defaultName)
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle")

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("saving")
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from("users")
        .update({ name })
        .eq("id", userId)

      if (error) throw error
      setStatus("saved")
      setTimeout(() => setStatus("idle"), 2500)
    } catch {
      setStatus("error")
      setTimeout(() => setStatus("idle"), 2500)
    }
  }

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-5 max-w-md">
      <Field
        label="Họ tên"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <Field
        label="Email"
        type="email"
        value={email}
        disabled
        readOnly
      />

      <button
        type="submit"
        disabled={status === "saving"}
        className="h-10 px-8 w-fit bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors disabled:opacity-60"
      >
        {status === "saving" ? "Đang lưu..." : status === "saved" ? "Đã lưu ✓" : status === "error" ? "Lỗi — thử lại" : "Lưu thay đổi"}
      </button>
    </form>
  )
}

interface PasswordProps {
  email: string
}

export function PasswordForm({ email }: PasswordProps) {
  const [current,  setCurrent]  = useState("")
  const [next,     setNext]     = useState("")
  const [confirm,  setConfirm]  = useState("")
  const [status,   setStatus]   = useState<"idle" | "saving" | "saved" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  const handleChange = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg("")

    if (next.length < 6) {
      setErrorMsg("Mật khẩu mới phải có ít nhất 6 ký tự.")
      return
    }
    if (next !== confirm) {
      setErrorMsg("Mật khẩu xác nhận không khớp.")
      return
    }

    setStatus("saving")
    const supabase = createClient()

    // Verify current password by re-authenticating
    const { error: reAuthError } = await supabase.auth.signInWithPassword({
      email,
      password: current,
    })
    if (reAuthError) {
      setErrorMsg("Mật khẩu hiện tại không đúng.")
      setStatus("idle")
      return
    }

    const { error } = await supabase.auth.updateUser({ password: next })
    if (error) {
      setErrorMsg("Đổi mật khẩu thất bại. Thử lại sau.")
      setStatus("error")
      setTimeout(() => setStatus("idle"), 2500)
      return
    }

    setStatus("saved")
    setCurrent(""); setNext(""); setConfirm("")
    setTimeout(() => setStatus("idle"), 3000)
  }

  return (
    <form onSubmit={handleChange} className="flex flex-col gap-5 max-w-md">
      <Field
        label="Mật khẩu hiện tại"
        type="password"
        value={current}
        onChange={e => setCurrent(e.target.value)}
        autoComplete="current-password"
        required
      />
      <Field
        label="Mật khẩu mới"
        type="password"
        value={next}
        onChange={e => setNext(e.target.value)}
        autoComplete="new-password"
        required
      />
      <Field
        label="Xác nhận mật khẩu mới"
        type="password"
        value={confirm}
        onChange={e => setConfirm(e.target.value)}
        autoComplete="new-password"
        required
      />

      {errorMsg && (
        <p className="text-[11px] text-red-500 -mt-2">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "saving"}
        className="h-10 px-8 w-fit bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors disabled:opacity-60"
      >
        {status === "saving" ? "Đang đổi..." : status === "saved" ? "Đã đổi mật khẩu ✓" : "Đổi mật khẩu"}
      </button>
    </form>
  )
}
