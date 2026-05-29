"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, ChevronDown, Minus, Plus, Check } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { ProductGallery } from "@/components/product/ProductGallery"
import { SizeSelector } from "@/components/product/SizeSelector"
import { ReviewSection } from "@/components/product/ReviewSection"
import { ProductGrid } from "@/components/product/ProductCard"
import { Container } from "@/components/layout/Container"
import { Section } from "@/components/layout/Section"
import { useCartStore } from "@/stores/useCartStore"
import { useWishlistStore } from "@/stores/useWishlistStore"
import { cn } from "@/utils/cn"
import type { Product, Review } from "@/types"

function formatPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}

function AccordionItem({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-t border-border">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-4 text-left"
      >
        <span className="text-xs uppercase tracking-[0.2em]">{title}</span>
        <ChevronDown strokeWidth={1.5} className={cn("w-4 h-4 text-foreground-subtle transition-transform duration-200", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5 text-sm text-foreground-muted leading-[1.8]">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

interface Props {
  product: Product
  related: Product[]
  reviews: Review[]
}

export function ProductDetailClient({ product, related, reviews }: Props) {
  const addItem      = useCartStore(s => s.addItem)
  const toggle       = useWishlistStore(s => s.toggle)
  const isWishlisted = useWishlistStore(s => s.isWishlisted(product.id))

  const [selectedSize,  setSelectedSize]  = useState(product.sizes[0] ?? "")
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "")
  const [qty,           setQty]           = useState(1)
  const [added,         setAdded]         = useState(false)

  const isSoldOut = product.stock === 0
  const isOnSale  = !!product.discount_price
  const salePrice = product.discount_price ?? product.price
  const savings   = isOnSale ? Math.round((1 - product.discount_price! / product.price) * 100) : 0

  const handleAddToCart = () => {
    if (!selectedSize || isSoldOut) return
    addItem(product, selectedSize, selectedColor, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <main>
      <Container>
        {/* Breadcrumb */}
        <nav className="py-4 flex items-center gap-2 text-[10px] uppercase tracking-widest text-foreground-subtle">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-foreground transition-colors">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category.toLowerCase().replace(/\s+/g,"-")}`} className="hover:text-foreground transition-colors">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 pb-16 md:pb-20">

          {/* Gallery */}
          <ProductGallery images={product.images} name={product.name} />

          {/* Info */}
          <div className="flex flex-col gap-6 md:pt-2">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-foreground-subtle mb-2">
                {product.category}
              </p>
              <h1 className="text-2xl md:text-3xl font-light tracking-tight leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-xl font-medium tabular-nums">{formatPrice(salePrice)}</span>
              {isOnSale && (
                <>
                  <span className="text-sm text-foreground-subtle line-through tabular-nums">{formatPrice(product.price)}</span>
                  <span className="text-[10px] uppercase tracking-widest text-foreground border border-foreground px-1.5 py-0.5">
                    -{savings}%
                  </span>
                </>
              )}
            </div>

            {/* Color selector */}
            {product.colors.length > 0 && (
              <div className="space-y-2.5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">Màu sắc</span>
                <div className="flex gap-2">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                      className={cn(
                        "w-7 h-7 rounded-full border-2 transition-all duration-150",
                        selectedColor === color
                          ? "border-foreground scale-110"
                          : "border-transparent hover:border-border-strong"
                      )}
                      style={{ backgroundColor: color, outline: "1px solid #E5E5E5" }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size selector */}
            <SizeSelector sizes={product.sizes} selected={selectedSize} onChange={setSelectedSize} />

            {/* Qty + Add to cart */}
            <div className="flex gap-3">
              <div className="flex items-center border border-border">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-10 h-11 flex items-center justify-center hover:bg-surface transition-colors"
                >
                  <Minus strokeWidth={1.5} className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm tabular-nums">{qty}</span>
                <button
                  onClick={() => setQty(q => Math.min(10, q + 1))}
                  className="w-10 h-11 flex items-center justify-center hover:bg-surface transition-colors"
                >
                  <Plus strokeWidth={1.5} className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={isSoldOut || !selectedSize}
                className={cn(
                  "flex-1 h-11 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.22em] transition-all duration-200",
                  isSoldOut
                    ? "bg-surface text-foreground-muted cursor-not-allowed"
                    : added
                    ? "bg-foreground/85 text-background"
                    : "bg-foreground text-background hover:bg-primary-hover disabled:opacity-50"
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {added ? (
                    <motion.span key="added" className="flex items-center gap-1.5"
                      initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}>
                      <Check strokeWidth={2} className="w-3.5 h-3.5" /> Đã thêm
                    </motion.span>
                  ) : (
                    <motion.span key="add"
                      initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}>
                      {isSoldOut ? "Hết hàng" : !selectedSize ? "Chọn size" : "Thêm vào giỏ"}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <button
                onClick={() => toggle(product.id)}
                className="w-11 h-11 border border-border flex items-center justify-center hover:border-border-strong transition-colors"
                aria-label="Wishlist"
              >
                <Heart
                  strokeWidth={1.5}
                  className={cn("w-4 h-4 transition-colors", isWishlisted && "fill-foreground stroke-foreground")}
                />
              </button>
            </div>

            {/* Accordion */}
            <div className="mt-2">
              <AccordionItem title="Mô tả sản phẩm">
                {product.description}
              </AccordionItem>
              <AccordionItem title="Chất liệu & Chăm sóc">
                <ul className="list-disc list-inside space-y-1">
                  <li>Chất liệu cao cấp, bền đẹp theo thời gian</li>
                  <li>Giặt máy ở 30°C với màu tương đồng</li>
                  <li>Không sấy khô, không tẩy</li>
                  <li>Ủi ở nhiệt độ thấp nếu cần</li>
                </ul>
              </AccordionItem>
              <AccordionItem title="Vận chuyển & Đổi trả">
                <ul className="list-disc list-inside space-y-1">
                  <li>Miễn phí vận chuyển cho đơn từ ₫500K</li>
                  <li>Giao hàng 2–4 ngày làm việc</li>
                  <li>Đổi trả miễn phí trong vòng 30 ngày</li>
                  <li>Hàng phải còn nguyên tag, chưa giặt</li>
                </ul>
              </AccordionItem>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <ReviewSection reviews={reviews} productId={product.id} />
      </Container>

      {related.length > 0 && (
        <Section size="md" bg="subtle">
          <Container>
            <h2 className="text-xl font-light tracking-tight mb-10">Có thể bạn cũng thích</h2>
            <ProductGrid products={related} columns={4} />
          </Container>
        </Section>
      )}
    </main>
  )
}
