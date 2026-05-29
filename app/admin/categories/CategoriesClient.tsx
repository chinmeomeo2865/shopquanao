"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { Pencil, Check, X, ExternalLink } from "lucide-react"
import { renameCategoryAction } from "./actions"
import type { CategoryInfo } from "@/services/categories"

function StatBadge({ label, value }: { label: string; value: number }) {
  return (
    <span className="text-[10px] text-foreground-subtle">
      <span className="tabular-nums text-foreground-muted">{value}</span> {label}
    </span>
  )
}

function CategoryRow({ cat }: { cat: CategoryInfo }) {
  const [editing, setEditing]   = useState(false)
  const [value,   setValue]     = useState(cat.label)
  const [error,   setError]     = useState("")
  const [pending, startTransition] = useTransition()

  const handleSave = () => {
    setError("")
    startTransition(async () => {
      const res = await renameCategoryAction(cat.slug, value)
      if (res?.error) { setError(res.error); return }
      setEditing(false)
    })
  }

  const handleCancel = () => { setValue(cat.label); setEditing(false); setError("") }

  return (
    <div className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-5 py-4 items-center border-b border-border last:border-0">
      {/* Name / edit */}
      <div className="min-w-0">
        {editing ? (
          <div className="flex flex-col gap-1.5">
            <input
              autoFocus
              value={value}
              onChange={e => setValue(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") handleSave(); if (e.key === "Escape") handleCancel() }}
              className="border-b border-foreground py-1 text-sm bg-transparent focus:outline-none w-full max-w-xs"
            />
            {error && <p className="text-[11px] text-red-500">{error}</p>}
          </div>
        ) : (
          <div>
            <p className="text-sm font-light">{cat.label}</p>
            <p className="text-[10px] text-foreground-subtle mt-0.5 font-mono">{cat.slug}</p>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="hidden md:flex items-center gap-4">
        <StatBadge label="sản phẩm" value={cat.productCount} />
        <StatBadge label="sale"     value={cat.onSaleCount} />
        <StatBadge label="featured" value={cat.featuredCount} />
        <StatBadge label="tồn kho"  value={cat.totalStock} />
      </div>

      {/* Links */}
      <Link
        href={`/admin/products?category=${cat.slug}`}
        className="hidden md:flex items-center gap-1 text-[10px] uppercase tracking-widest text-foreground-subtle hover:text-foreground transition-colors"
      >
        <ExternalLink strokeWidth={1.5} className="w-3 h-3" />
        Sản phẩm
      </Link>

      <Link
        href={`/shop?category=${cat.slug}`}
        target="_blank"
        className="hidden md:flex items-center gap-1 text-[10px] uppercase tracking-widest text-foreground-subtle hover:text-foreground transition-colors"
      >
        <ExternalLink strokeWidth={1.5} className="w-3 h-3" />
        Shop
      </Link>

      {/* Edit controls */}
      <div className="flex items-center gap-2 shrink-0">
        {editing ? (
          <>
            <button onClick={handleSave} disabled={pending}
              className="p-1.5 text-foreground hover:opacity-70 transition-opacity disabled:opacity-40">
              <Check strokeWidth={1.5} className="w-4 h-4" />
            </button>
            <button onClick={handleCancel}
              className="p-1.5 text-foreground-subtle hover:text-foreground transition-colors">
              <X strokeWidth={1.5} className="w-4 h-4" />
            </button>
          </>
        ) : (
          <button onClick={() => setEditing(true)}
            className="p-1.5 text-foreground-subtle hover:text-foreground transition-colors">
            <Pencil strokeWidth={1.5} className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}

export function CategoriesClient({ categories }: { categories: CategoryInfo[] }) {
  return (
    <div className="space-y-6">
      <div className="border border-border">
        <div className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-5 py-3 text-[9px] uppercase tracking-widest text-foreground-subtle bg-surface border-b border-border">
          <span>Danh mục</span>
          <span className="hidden md:block">Thống kê</span>
          <span className="hidden md:block" />
          <span className="hidden md:block" />
          <span>Sửa</span>
        </div>

        {categories.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-foreground-muted">
            Chưa có danh mục nào.
          </div>
        ) : (
          categories.map(cat => <CategoryRow key={cat.slug} cat={cat} />)
        )}
      </div>

      <div className="border border-border p-5 space-y-2 bg-surface">
        <p className="text-[10px] uppercase tracking-widest text-foreground-subtle">Lưu ý</p>
        <p className="text-xs text-foreground-muted leading-relaxed">
          Đổi tên danh mục sẽ cập nhật toàn bộ sản phẩm thuộc danh mục đó và ảnh hưởng đến URL filter trên trang Shop.
          Sau khi đổi tên, cần cập nhật lại các link menu nếu có hardcode.
        </p>
      </div>
    </div>
  )
}
