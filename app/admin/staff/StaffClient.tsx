"use client"

import { useState, useTransition } from "react"
import { Shield, Truck, UserX, Plus } from "lucide-react"
import { changeRoleAction, promoteByEmailAction } from "./actions"
import type { UserRow } from "@/services/users"

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })
}

const ROLE_CONFIG = {
  admin:   { label: "Admin",   icon: Shield, cls: "bg-foreground text-background" },
  shipper: { label: "Shipper", icon: Truck,  cls: "bg-surface text-foreground border border-border" },
}

function StaffRow({ user, currentUserId }: { user: UserRow; currentUserId?: string }) {
  const [pending, startTransition] = useTransition()
  const isSelf = user.id === currentUserId

  const handleChange = (role: "user" | "admin" | "shipper") => {
    if (!confirm(`Đổi role của ${user.name || user.email} thành "${role}"?`)) return
    startTransition(() => changeRoleAction(user.id, role))
  }

  const cfg = ROLE_CONFIG[user.role as keyof typeof ROLE_CONFIG]

  return (
    <div className="grid grid-cols-[1fr_auto_auto] md:grid-cols-[2fr_1fr_1fr_auto] gap-4 px-5 py-4 items-center border-b border-border last:border-0">
      <div className="min-w-0">
        <p className="text-sm font-light truncate">{user.name || "—"}</p>
        <p className="text-xs text-foreground-muted truncate">{user.email}</p>
      </div>

      <span className={`hidden md:inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-2 py-1 w-fit ${cfg?.cls ?? "bg-surface text-foreground"}`}>
        {cfg && <cfg.icon strokeWidth={1.5} className="w-3 h-3" />}
        {cfg?.label ?? user.role}
      </span>

      <span className="hidden md:block text-xs text-foreground-muted">{formatDate(user.created_at)}</span>

      {!isSelf && (
        <div className="flex items-center gap-2 shrink-0">
          {user.role !== "admin" && (
            <button
              onClick={() => handleChange("admin")}
              disabled={pending}
              className="text-[10px] uppercase tracking-widest px-3 py-1.5 border border-border hover:border-foreground hover:bg-foreground hover:text-background transition-colors disabled:opacity-40"
            >
              → Admin
            </button>
          )}
          {user.role !== "shipper" && (
            <button
              onClick={() => handleChange("shipper")}
              disabled={pending}
              className="text-[10px] uppercase tracking-widest px-3 py-1.5 border border-border hover:border-foreground hover:bg-foreground hover:text-background transition-colors disabled:opacity-40"
            >
              → Shipper
            </button>
          )}
          <button
            onClick={() => handleChange("user")}
            disabled={pending}
            title="Xoá khỏi staff"
            className="p-1.5 text-foreground-subtle hover:text-foreground transition-colors disabled:opacity-40"
          >
            <UserX strokeWidth={1.5} className="w-4 h-4" />
          </button>
        </div>
      )}
      {isSelf && <span className="text-[10px] text-foreground-subtle">(bạn)</span>}
    </div>
  )
}

function PromoteForm() {
  const [email,   setEmail]   = useState("")
  const [role,    setRole]    = useState<"admin" | "shipper">("shipper")
  const [msg,     setMsg]     = useState<{ type: "ok" | "err"; text: string } | null>(null)
  const [pending, startTransition] = useTransition()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setMsg(null)
    startTransition(async () => {
      const res = await promoteByEmailAction(email.trim(), role)
      if (res?.error) setMsg({ type: "err", text: res.error })
      else { setMsg({ type: "ok", text: `Đã cấp quyền ${role} cho ${res?.name}.` }); setEmail("") }
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
      <div className="flex flex-col gap-1.5">
        <label className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">Email tài khoản</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="user@example.com"
          required
          className="border-b border-border py-2.5 text-sm bg-transparent focus:outline-none focus:border-foreground transition-colors placeholder:text-foreground-subtle"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">Cấp quyền</label>
        <div className="flex gap-3">
          {(["shipper", "admin"] as const).map(r => (
            <label key={r} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="role"
                value={r}
                checked={role === r}
                onChange={() => setRole(r)}
                className="accent-foreground"
              />
              <span className="text-sm capitalize">{r}</span>
            </label>
          ))}
        </div>
      </div>

      {msg && (
        <p className={`text-[11px] ${msg.type === "ok" ? "text-foreground-muted" : "text-red-500"}`}>
          {msg.text}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="h-10 px-8 w-fit bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors disabled:opacity-60"
      >
        {pending ? "Đang xử lý..." : "Cấp quyền"}
      </button>
    </form>
  )
}

interface Props {
  staff: UserRow[]
  currentUserId?: string
}

export function StaffClient({ staff, currentUserId }: Props) {
  return (
    <div className="space-y-10">
      {/* Staff table */}
      <div className="border border-border">
        <div className="grid grid-cols-[1fr_auto_auto_auto] md:grid-cols-[2fr_1fr_1fr_auto] gap-4 px-5 py-3 text-[9px] uppercase tracking-widest text-foreground-subtle bg-surface border-b border-border">
          <span>Tài khoản</span>
          <span className="hidden md:block">Quyền</span>
          <span className="hidden md:block">Ngày tham gia</span>
          <span>Thao tác</span>
        </div>

        {staff.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-foreground-muted">
            Chưa có tài khoản nội bộ nào.
          </div>
        ) : (
          staff.map(u => <StaffRow key={u.id} user={u} currentUserId={currentUserId} />)
        )}
      </div>

      {/* Promote section */}
      <div className="space-y-5">
        <div className="flex items-center gap-2">
          <Plus strokeWidth={1.5} className="w-4 h-4 text-foreground-muted" />
          <h2 className="text-sm uppercase tracking-[0.2em] text-foreground-muted">Thêm tài khoản nội bộ</h2>
        </div>
        <p className="text-xs text-foreground-subtle -mt-2">
          Nhập email của tài khoản khách hàng đã đăng ký để cấp quyền admin hoặc shipper.
        </p>
        <PromoteForm />
      </div>
    </div>
  )
}
