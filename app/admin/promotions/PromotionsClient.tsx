"use client"

import { useState, useTransition, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { X, Tag, Percent } from "lucide-react"
import { removeDiscountAction, applyBulkDiscountAction, removeAllDiscountsAction, applyDiscountAction } from "./actions"
import type { Product } from "@/types"

function formatPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}

/* ── On-sale product row ── */
function SaleRow({ product }: { product: Product }) {
  const [pending, startTransition] = useTransition()
  const [editing, setEditing]      = useState(false)
  const [newPrice, setNewPrice]    = useState(String(product.discount_price ?? ""))

  const savePct = product.discount_price
    ? Math.round((1 - product.discount_price / product.price) * 100)
    : 0

  const handleRemove = () =>
    startTransition(() => removeDiscountAction(product.id))

  const handleSave = () =>
    startTransition(async () => {
      const val = Number(newPrice)
      if (!val || val >= product.price) return
      await applyDiscountAction(product.id, val)
      setEditing(false)
    })

  return (
    <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-4 py-3 items-center border-b border-border last:border-0 hover:bg-surface transition-colors min-w-[600px]">
      <div className="relative w-10 aspect-[3/4] bg-surface shrink-0 overflow-hidden">
        {product.images[0] && (
          <Image src={product.images[0]} alt={product.name} fill sizes="40px" className="object-cover" />
        )}
      </div>

      <div className="min-w-0">
        <Link href={`/admin/products/${product.id}/edit`} className="text-sm font-light truncate hover:underline underline-offset-2 block">
          {product.name}
        </Link>
        <p className="text-[10px] text-foreground-subtle">{product.category}</p>
      </div>

      <div className="text-right">
        {editing ? (
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={newPrice}
              onChange={e => setNewPrice(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") handleSave(); if (e.key === "Escape") setEditing(false) }}
              className="w-28 border-b border-foreground py-1 text-sm bg-transparent text-right focus:outline-none"
              autoFocus
            />
            <button onClick={handleSave} disabled={pending}
              className="text-[10px] uppercase tracking-widest text-foreground hover:opacity-70 disabled:opacity-40">
              Lưu
            </button>
          </div>
        ) : (
          <button onClick={() => setEditing(true)} className="text-right group">
            <p className="text-xs tabular-nums">{formatPrice(product.discount_price!)}</p>
            <p className="text-[10px] text-foreground-subtle line-through tabular-nums">{formatPrice(product.price)}</p>
          </button>
        )}
      </div>

      <span className="text-sm tabular-nums font-light text-foreground-muted">-{savePct}%</span>

      <button
        onClick={handleRemove}
        disabled={pending}
        title="Xoá giá sale"
        className="p-1.5 text-foreground-subtle hover:text-foreground transition-colors disabled:opacity-40"
      >
        <X strokeWidth={1.5} className="w-4 h-4" />
      </button>
    </div>
  )
}

/* ── Bulk discount panel ── */
function BulkPanel({ categories }: { categories: string[] }) {
  const [category, setCategory] = useState(categories[0] ?? "")
  const [percent,  setPercent]  = useState("10")
  const [pending,  startTransition] = useTransition()
  const [msg,      setMsg]          = useState<{ type: "ok" | "err"; text: string } | null>(null)

  const handleApply = () => {
    setMsg(null)
    startTransition(async () => {
      try {
        const res = await applyBulkDiscountAction(category, Number(percent))
        setMsg({ type: "ok", text: `Đã áp dụng -${percent}% cho ${res?.count} sản phẩm "${category}"` })
      } catch (e) {
        setMsg({ type: "err", text: (e as Error).message })
      }
    })
  }

  const handleRemoveAll = () => {
    if (!confirm(`Xoá toàn bộ giá sale cho danh mục "${category}"?`)) return
    setMsg(null)
    startTransition(async () => {
      await removeAllDiscountsAction(category)
      setMsg({ type: "ok", text: `Đã xoá sale cho toàn bộ "${category}"` })
    })
  }

  return (
    <div className="border border-border p-5 space-y-5">
      <div className="flex items-center gap-2">
        <Percent strokeWidth={1.5} className="w-4 h-4 text-foreground-muted" />
        <p className="text-[10px] uppercase tracking-widest text-foreground-muted">Áp dụng khuyến mãi hàng loạt</p>
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">Danh mục</label>
          <select value={category} onChange={e => setCategory(e.target.value)}
            className="border-b border-border py-2 text-sm bg-transparent focus:outline-none focus:border-foreground pr-4">
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">Giảm giá (%)</label>
          <div className="flex items-center gap-1">
            <input type="number" min="1" max="99" value={percent} onChange={e => setPercent(e.target.value)}
              className="border-b border-border py-2 text-sm bg-transparent focus:outline-none focus:border-foreground w-16 text-right" />
            <span className="text-sm text-foreground-muted">%</span>
          </div>
        </div>

        <button onClick={handleApply} disabled={pending}
          className="h-9 px-5 bg-foreground text-background text-[10px] uppercase tracking-widest hover:bg-primary-hover transition-colors disabled:opacity-50">
          Áp dụng
        </button>
        <button onClick={handleRemoveAll} disabled={pending}
          className="h-9 px-5 border border-border text-[10px] uppercase tracking-widest hover:border-foreground transition-colors disabled:opacity-50">
          Xoá sale cả danh mục
        </button>
      </div>

      {msg && (
        <p className={`text-xs ${msg.type === "ok" ? "text-foreground-muted" : "text-red-500"}`}>{msg.text}</p>
      )}
    </div>
  )
}

/* ── Main client ── */
export function PromotionsClient({ products }: { products: Product[] }) {
  const [tab, setTab] = useState<"sale" | "all">("sale")

  const categories  = useMemo(() => [...new Set(products.map(p => p.category))].sort(), [products])
  const onSale      = useMemo(() => products.filter(p => !!p.discount_price), [products])
  const notOnSale   = useMemo(() => products.filter(p => !p.discount_price), [products])

  const totalSaved  = onSale.reduce((s, p) => s + (p.price - p.discount_price!), 0)

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-3 gap-4">
        <div className="border border-border p-4">
          <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mb-1">Đang sale</p>
          <p className="text-xl font-light tabular-nums">{onSale.length}</p>
          <p className="text-xs text-foreground-muted mt-0.5">sản phẩm</p>
        </div>
        <div className="border border-border p-4">
          <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mb-1">Chưa sale</p>
          <p className="text-xl font-light tabular-nums">{notOnSale.length}</p>
          <p className="text-xs text-foreground-muted mt-0.5">sản phẩm</p>
        </div>
        <div className="border border-border p-4">
          <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mb-1">Tổng tiết kiệm</p>
          <p className="text-xl font-light tabular-nums">
            {totalSaved >= 1_000_000 ? `${(totalSaved / 1_000_000).toFixed(1)}M` : `${Math.round(totalSaved / 1000)}K`} ₫
          </p>
          <p className="text-xs text-foreground-muted mt-0.5">tổng discount</p>
        </div>
      </div>

      {/* Bulk panel */}
      <BulkPanel categories={categories} />

      {/* Tabs */}
      <div className="flex gap-0 border-b border-border">
        {([
          { key: "sale", label: `Đang sale (${onSale.length})` },
          { key: "all",  label: `Chưa sale (${notOnSale.length})` },
        ] as const).map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-5 py-2.5 text-[10px] uppercase tracking-widest transition-colors border-b-2 -mb-px ${
              tab === t.key ? "border-foreground text-foreground" : "border-transparent text-foreground-muted hover:text-foreground"
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Table */}
      {tab === "sale" ? (
        <div className="border border-border overflow-x-auto">
          <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-4 py-2.5 text-[9px] uppercase tracking-widest text-foreground-subtle bg-surface border-b border-border min-w-[600px]">
            <span>Ảnh</span><span>Sản phẩm</span><span>Giá sale</span><span>Giảm</span><span>Xoá</span>
          </div>
          {onSale.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-foreground-muted">Chưa có sản phẩm nào đang sale.</div>
          ) : (
            onSale.map(p => <SaleRow key={p.id} product={p} />)
          )}
        </div>
      ) : (
        <div className="border border-border overflow-x-auto">
          <div className="grid grid-cols-[auto_1fr_auto] gap-4 px-4 py-2.5 text-[9px] uppercase tracking-widest text-foreground-subtle bg-surface border-b border-border min-w-[400px]">
            <span>Ảnh</span><span>Sản phẩm</span><span>Giá gốc</span>
          </div>
          {notOnSale.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-foreground-muted">Tất cả sản phẩm đều đang sale.</div>
          ) : (
            notOnSale.map(p => (
              <div key={p.id} className="grid grid-cols-[auto_1fr_auto] gap-4 px-4 py-3 items-center border-b border-border last:border-0 hover:bg-surface transition-colors min-w-[400px]">
                <div className="relative w-10 aspect-[3/4] bg-surface shrink-0 overflow-hidden">
                  {p.images[0] && <Image src={p.images[0]} alt={p.name} fill sizes="40px" className="object-cover" />}
                </div>
                <div className="min-w-0">
                  <Link href={`/admin/products/${p.id}/edit`} className="text-sm font-light truncate hover:underline underline-offset-2 block">{p.name}</Link>
                  <p className="text-[10px] text-foreground-subtle">{p.category}</p>
                </div>
                <span className="text-xs tabular-nums text-foreground-muted">{formatPrice(p.price)}</span>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "sale" && <p className="text-xs text-foreground-subtle">Click vào giá để chỉnh sửa trực tiếp</p>}
      {tab !== "sale" && (
        <div className="flex items-center gap-2 text-xs text-foreground-subtle">
          <Tag strokeWidth={1.5} className="w-3.5 h-3.5" />
          Dùng "Áp dụng khuyến mãi hàng loạt" để sale cả danh mục, hoặc chỉnh từng sản phẩm qua trang Sửa sản phẩm.
        </div>
      )}
    </div>
  )
}
