"use client"

import { useActionState, useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Loader2 } from "lucide-react"
import type { Product } from "@/types"

const CATEGORIES = ["T-Shirts", "Knitwear", "Pants", "Shirts", "Outerwear"]
const GENDERS    = [{ value: "unisex", label: "Unisex" }, { value: "male", label: "Nam" }, { value: "female", label: "Nữ" }]
const ALL_SIZES  = ["XS", "S", "M", "L", "XL", "XXL"]

type FormAction = (prevState: unknown, formData: FormData) => Promise<{ error: string } | null>

interface Props {
  mode: "create" | "edit"
  product?: Product
  action: FormAction
}

export function ProductForm({ mode, product, action }: Props) {
  const [state, formAction, pending] = useActionState(action, null)

  // controlled state for arrays
  const [sizes, setSizes]   = useState<string[]>(product?.sizes ?? [])
  const [images, setImages] = useState(product?.images?.join(", ") ?? "")
  const [colors, setColors] = useState(product?.colors?.join(", ") ?? "")
  const [name, setName]     = useState(product?.name ?? "")
  const [slug, setSlug]     = useState(product?.slug ?? "")

  // auto-generate slug from name (create mode only)
  useEffect(() => {
    if (mode === "edit") return
    setSlug(name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""))
  }, [name, mode])

  function toggleSize(s: string) {
    setSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
  }

  const error = state && typeof state === "object" && "error" in state ? (state as { error: string }).error : null

  return (
    <div className="space-y-8 max-w-2xl">
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="text-foreground-subtle hover:text-foreground transition-colors">
          <ArrowLeft strokeWidth={1.5} className="w-4 h-4" />
        </Link>
        <h1 className="text-2xl font-light tracking-tight">
          {mode === "create" ? "Thêm sản phẩm" : "Chỉnh sửa sản phẩm"}
        </h1>
      </div>

      {error && (
        <p className="text-sm text-red-500 border border-red-200 bg-red-50 px-4 py-3">{error}</p>
      )}

      <form action={formAction} className="space-y-6">
        {/* hidden inputs for array fields */}
        <input type="hidden" name="sizes"  value={sizes.join(",")} />
        <input type="hidden" name="images" value={images} />
        <input type="hidden" name="colors" value={colors} />

        {/* Name + Slug */}
        <div className="grid grid-cols-2 gap-4">
          <Field label="Tên sản phẩm *">
            <input
              name="name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              className="input-underline w-full"
              placeholder="Áo thun oversize"
            />
          </Field>
          <Field label="Slug *">
            <input
              name="slug"
              value={slug}
              onChange={e => setSlug(e.target.value)}
              required
              className="input-underline w-full"
              placeholder="ao-thun-oversize"
            />
          </Field>
        </div>

        {/* Description */}
        <Field label="Mô tả">
          <textarea
            name="description"
            defaultValue={product?.description}
            rows={3}
            className="input-underline w-full resize-none"
            placeholder="Mô tả ngắn về sản phẩm..."
          />
        </Field>

        {/* Price + Discount */}
        <div className="grid grid-cols-2 gap-4">
          <Field label="Giá gốc (VNĐ) *">
            <input
              name="price"
              type="number"
              defaultValue={product?.price}
              required
              min={0}
              className="input-underline w-full"
              placeholder="350000"
            />
          </Field>
          <Field label="Giá sale (để trống nếu không)">
            <input
              name="discount_price"
              type="number"
              defaultValue={product?.discount_price}
              min={0}
              className="input-underline w-full"
              placeholder="280000"
            />
          </Field>
        </div>

        {/* Category + Gender */}
        <div className="grid grid-cols-2 gap-4">
          <Field label="Danh mục *">
            <select
              name="category"
              defaultValue={product?.category ?? ""}
              required
              className="input-underline w-full bg-transparent"
            >
              <option value="" disabled>Chọn danh mục</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Giới tính">
            <select
              name="gender"
              defaultValue={product?.gender ?? "unisex"}
              className="input-underline w-full bg-transparent"
            >
              {GENDERS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
            </select>
          </Field>
        </div>

        {/* Stock + Brand */}
        <div className="grid grid-cols-2 gap-4">
          <Field label="Tồn kho *">
            <input
              name="stock"
              type="number"
              defaultValue={product?.stock ?? 0}
              required
              min={0}
              className="input-underline w-full"
            />
          </Field>
          <Field label="Thương hiệu">
            <input
              name="brand"
              defaultValue={product?.brand}
              className="input-underline w-full"
              placeholder="CHIN"
            />
          </Field>
        </div>

        {/* Sizes */}
        <Field label="Sizes">
          <div className="flex gap-3 flex-wrap pt-1">
            {ALL_SIZES.map(s => (
              <button
                key={s}
                type="button"
                onClick={() => toggleSize(s)}
                className={`h-8 w-10 text-xs border transition-colors ${
                  sizes.includes(s)
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-foreground-muted hover:border-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </Field>

        {/* Colors */}
        <Field label="Màu sắc (phân cách bằng dấu phẩy)">
          <input
            value={colors}
            onChange={e => setColors(e.target.value)}
            className="input-underline w-full"
            placeholder="Black, White, Navy"
          />
        </Field>

        {/* Images */}
        <Field label="URLs ảnh (phân cách bằng dấu phẩy)">
          <textarea
            value={images}
            onChange={e => setImages(e.target.value)}
            rows={3}
            className="input-underline w-full resize-none"
            placeholder="https://... , https://..."
          />
        </Field>

        {/* Featured */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="featured"
            name="featured"
            defaultChecked={product?.featured}
            className="w-4 h-4 accent-foreground"
          />
          <label htmlFor="featured" className="text-sm text-foreground-muted">
            Hiển thị nổi bật trên trang chủ
          </label>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={pending}
            className="h-10 px-8 bg-foreground text-background text-[10px] uppercase tracking-widest hover:bg-primary-hover transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {pending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            {mode === "create" ? "Tạo sản phẩm" : "Lưu thay đổi"}
          </button>
          <Link href="/admin/products" className="text-sm text-foreground-muted hover:text-foreground transition-colors">
            Huỷ
          </Link>
        </div>
      </form>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] uppercase tracking-widest text-foreground-subtle">{label}</label>
      {children}
    </div>
  )
}
