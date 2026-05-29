"use client"

import { useState, useTransition } from "react"
import Image from "next/image"
import Link from "next/link"
import { Plus, Search, Edit2, Trash2 } from "lucide-react"
import { deleteProductAction } from "./actions"
import type { Product } from "@/types"

function formatPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}

export function AdminProductsClient({ initialProducts }: { initialProducts: Product[] }) {
  const [q, setQ]           = useState("")
  const [products, setProducts] = useState(initialProducts)
  const [isPending, startTransition] = useTransition()

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.category.toLowerCase().includes(q.toLowerCase())
  )

  const handleDelete = (id: string) => {
    if (!confirm("Xoá sản phẩm này?")) return
    startTransition(async () => {
      await deleteProductAction(id)
      setProducts(prev => prev.filter(p => p.id !== id))
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-light tracking-tight">Sản phẩm</h1>
        <Link href="/admin/products/new" className="h-9 px-5 bg-foreground text-background text-[10px] uppercase tracking-widest hover:bg-primary-hover transition-colors flex items-center gap-2">
          <Plus strokeWidth={1.5} className="w-3.5 h-3.5" />
          Thêm mới
        </Link>
      </div>

      {/* Search */}
      <div className="relative max-w-xs">
        <Search strokeWidth={1.5} className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-foreground-subtle" />
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Tìm sản phẩm..."
          className="w-full pl-9 pr-4 h-9 text-sm border border-border bg-transparent focus:outline-none focus:border-foreground transition-colors"
        />
      </div>

      {/* Table */}
      <div className="border border-border overflow-x-auto">
        <div className="grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 px-4 py-2.5 text-[9px] uppercase tracking-widest text-foreground-subtle bg-surface min-w-[640px]">
          <span>Ảnh</span><span>Sản phẩm</span><span>Giá</span><span>Danh mục</span><span>Tồn kho</span><span>Hành động</span>
        </div>

        <div className="divide-y divide-border min-w-[640px]">
          {filtered.map(p => (
            <div key={p.id} className="grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 px-4 py-3 items-center hover:bg-surface transition-colors">
              <div className="relative w-10 aspect-[3/4] bg-surface shrink-0 overflow-hidden">
                {p.images[0] && <Image src={p.images[0]} alt={p.name} fill sizes="40px" className="object-cover" />}
              </div>

              <div className="min-w-0">
                <p className="text-sm truncate">{p.name}</p>
                <p className="text-[10px] text-foreground-subtle">{p.slug}</p>
              </div>

              <div className="text-right">
                <p className="text-xs tabular-nums">{formatPrice(p.discount_price ?? p.price)}</p>
                {p.discount_price && (
                  <p className="text-[10px] text-foreground-subtle line-through tabular-nums">{formatPrice(p.price)}</p>
                )}
              </div>

              <span className="text-xs text-foreground-muted">{p.category}</span>

              <span className={`text-xs tabular-nums ${p.stock < 5 ? "text-red-500" : "text-foreground-muted"}`}>
                {p.stock}
              </span>

              <div className="flex items-center gap-2">
                <Link href={`/admin/products/${p.id}/edit`}
                  className="text-foreground-subtle hover:text-foreground transition-colors">
                  <Edit2 strokeWidth={1.5} className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={() => handleDelete(p.id)}
                  disabled={isPending}
                  className="text-foreground-subtle hover:text-foreground transition-colors disabled:opacity-40"
                >
                  <Trash2 strokeWidth={1.5} className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-foreground-subtle">{filtered.length} sản phẩm</p>
    </div>
  )
}
