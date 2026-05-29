"use client"

import { useState, useTransition, useMemo } from "react"
import Image from "next/image"
import { Search, Star, Eye, EyeOff } from "lucide-react"
import { toggleFeaturedAction, toggleStockAction, batchFeaturedAction } from "./actions"
import type { Product } from "@/types"

function Toggle({
  active, label, icon: Icon, onToggle, pending,
}: {
  active: boolean
  label: string
  icon: React.ElementType
  onToggle: () => void
  pending: boolean
}) {
  return (
    <button
      onClick={onToggle}
      disabled={pending}
      title={label}
      className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] uppercase tracking-widest transition-colors disabled:opacity-40 ${
        active
          ? "bg-foreground text-background"
          : "border border-border text-foreground-subtle hover:border-foreground hover:text-foreground"
      }`}
    >
      <Icon strokeWidth={1.5} className="w-3 h-3 shrink-0" />
      {label}
    </button>
  )
}

function ProductRow({ product }: { product: Product }) {
  const [pending, startTransition] = useTransition()

  return (
    <div className="grid grid-cols-[auto_1fr_auto_auto] gap-4 px-4 py-3 items-center border-b border-border last:border-0 hover:bg-surface transition-colors min-w-[520px]">
      <div className="relative w-10 aspect-[3/4] bg-surface shrink-0 overflow-hidden">
        {product.images[0] && (
          <Image src={product.images[0]} alt={product.name} fill sizes="40px" className="object-cover" />
        )}
      </div>

      <div className="min-w-0">
        <p className="text-sm truncate font-light">{product.name}</p>
        <p className="text-[10px] text-foreground-subtle mt-0.5">{product.category} · {product.stock} tồn kho</p>
      </div>

      <Toggle
        active={!!product.featured}
        label="Featured"
        icon={Star}
        pending={pending}
        onToggle={() => startTransition(() => toggleFeaturedAction(product.id, !product.featured))}
      />
      <Toggle
        active={product.stock > 0}
        label={product.stock > 0 ? "Hiển thị" : "Ẩn"}
        icon={product.stock > 0 ? Eye : EyeOff}
        pending={pending}
        onToggle={() => startTransition(() => toggleStockAction(product.id, product.stock))}
      />
    </div>
  )
}

function BatchPanel({ categories }: { categories: string[] }) {
  const [category, setCategory] = useState(categories[0] ?? "")
  const [pending, startTransition] = useTransition()
  const [msg, setMsg]             = useState("")

  const handle = (featured: boolean) => {
    setMsg("")
    startTransition(async () => {
      await batchFeaturedAction(category, featured)
      setMsg(`Đã ${featured ? "bật" : "tắt"} featured cho toàn bộ "${category}"`)
      setTimeout(() => setMsg(""), 3000)
    })
  }

  return (
    <div className="border border-border p-5 space-y-4">
      <p className="text-[10px] uppercase tracking-widest text-foreground-subtle">Thao tác hàng loạt — Featured</p>
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">Danh mục</label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="border-b border-border py-2 text-sm bg-transparent focus:outline-none focus:border-foreground transition-colors pr-4"
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <button onClick={() => handle(true)}  disabled={pending}
          className="h-9 px-4 text-[10px] uppercase tracking-widest bg-foreground text-background hover:bg-primary-hover transition-colors disabled:opacity-50">
          Bật featured
        </button>
        <button onClick={() => handle(false)} disabled={pending}
          className="h-9 px-4 text-[10px] uppercase tracking-widest border border-border hover:border-foreground transition-colors disabled:opacity-50">
          Tắt featured
        </button>
      </div>
      {msg && <p className="text-xs text-foreground-muted">{msg}</p>}
    </div>
  )
}

export function VisibilityClient({ products }: { products: Product[] }) {
  const [q, setQ] = useState("")
  const [filter, setFilter] = useState<"all" | "featured" | "hidden">("all")

  const categories = useMemo(() => [...new Set(products.map(p => p.category))].sort(), [products])

  const filtered = useMemo(() => {
    let list = products
    if (q) list = list.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.category.toLowerCase().includes(q.toLowerCase()))
    if (filter === "featured") list = list.filter(p => p.featured)
    if (filter === "hidden")   list = list.filter(p => p.stock === 0)
    return list
  }, [products, q, filter])

  const featuredCount = products.filter(p => p.featured).length
  const hiddenCount   = products.filter(p => p.stock === 0).length

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Tổng sản phẩm",  value: products.length },
          { label: "Đang featured",   value: featuredCount },
          { label: "Đã ẩn (stock=0)", value: hiddenCount },
        ].map(s => (
          <div key={s.label} className="border border-border p-4">
            <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mb-1">{s.label}</p>
            <p className="text-xl font-light tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Batch */}
      <BatchPanel categories={categories} />

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search strokeWidth={1.5} className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-foreground-subtle pointer-events-none" />
          <input
            value={q} onChange={e => setQ(e.target.value)}
            placeholder="Tìm sản phẩm..."
            className="pl-9 pr-4 py-2 text-sm border-b border-border bg-transparent focus:outline-none focus:border-foreground transition-colors"
          />
        </div>
        {(["all", "featured", "hidden"] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`text-[10px] uppercase tracking-widest px-3 py-1.5 transition-colors ${filter === f ? "bg-foreground text-background" : "border border-border text-foreground-muted hover:border-foreground"}`}>
            {f === "all" ? "Tất cả" : f === "featured" ? "Featured" : "Đã ẩn"}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="border border-border overflow-x-auto">
        <div className="grid grid-cols-[auto_1fr_auto_auto] gap-4 px-4 py-2.5 text-[9px] uppercase tracking-widest text-foreground-subtle bg-surface border-b border-border min-w-[520px]">
          <span>Ảnh</span><span>Sản phẩm</span><span>Featured</span><span>Hiển thị</span>
        </div>
        <div>
          {filtered.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-foreground-muted">Không có sản phẩm nào.</div>
          ) : (
            filtered.map(p => <ProductRow key={p.id} product={p} />)
          )}
        </div>
      </div>

      <p className="text-xs text-foreground-subtle">{filtered.length} sản phẩm</p>
    </div>
  )
}
