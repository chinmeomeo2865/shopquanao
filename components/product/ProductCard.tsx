"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingBag, Check } from "lucide-react"
import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/utils/cn"
import { type Product } from "@/types"
import { useCartStore } from "@/stores/useCartStore"

/* ============================================================
   HELPERS
   ============================================================ */

function formatPrice(amount: number) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(amount)
}

function isNewProduct(createdAt: string, days = 14) {
  return Date.now() - new Date(createdAt).getTime() < days * 86_400_000
}

/* ============================================================
   PRODUCT CARD
   ============================================================ */

interface ProductCardProps {
  product: Product
  priority?: boolean
  showCategory?: boolean
  onAddToCart?: (product: Product, size?: string) => void
  onWishlistToggle?: (id: string, active: boolean) => void
  isWishlisted?: boolean
}

export function ProductCard({
  product,
  priority = false,
  showCategory = true,
  onAddToCart,
  onWishlistToggle,
  isWishlisted = false,
}: ProductCardProps) {
  const addItemToCart = useCartStore(s => s.addItem)
  const [wishlisted, setWishlisted] = useState(isWishlisted)
  const [added, setAdded]           = useState(false)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)

  const isSoldOut  = product.stock === 0
  const isNew      = isNewProduct(product.created_at)
  const isOnSale   = !!product.discount_price
  const salePrice  = product.discount_price ?? product.price
  const savings    = isOnSale
    ? Math.round((1 - product.discount_price! / product.price) * 100)
    : 0
  const hasAltImg  = product.images.length > 1
  const hasSizes   = product.sizes.length > 0

  const handleWishlist = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()
      const next = !wishlisted
      setWishlisted(next)
      onWishlistToggle?.(product.id, next)
    },
    [wishlisted, product.id, onWishlistToggle]
  )

  const handleAddToCart = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()
      if (isSoldOut || added) return
      const size  = selectedSize ?? (hasSizes ? product.sizes[0] : "")
      const color = product.colors[0] ?? ""
      if (onAddToCart) {
        onAddToCart(product, size ?? undefined)
      } else {
        addItemToCart(product, size ?? "", color)
      }
      setAdded(true)
      setTimeout(() => setAdded(false), 1600)
    },
    [product, selectedSize, hasSizes, isSoldOut, added, onAddToCart, addItemToCart]
  )

  const handleSizeSelect = useCallback(
    (e: React.MouseEvent, size: string) => {
      e.preventDefault()
      e.stopPropagation()
      setSelectedSize((prev) => (prev === size ? null : size))
    },
    []
  )

  return (
    <article className="group/card relative flex flex-col select-none">

      {/* ============================================================
          IMAGE BLOCK
          ============================================================ */}
      <Link
        href={`/shop/${product.slug}`}
        aria-label={product.name}
        className={cn(
          "relative block aspect-[3/4] overflow-hidden bg-surface",
          // Hover shadow — appears with the scale
          "transition-shadow duration-500",
          "hover:shadow-md"
        )}
      >
        {/* Images — scale together as one unit */}
        <div
          className={cn(
            "absolute inset-0",
            "transition-transform duration-600 ease-out",
            "group-hover/card:scale-[1.04]"
          )}
        >
          {/* Primary image */}
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={cn(
              "object-cover",
              hasAltImg
                ? "transition-opacity duration-450 ease-in-out group-hover/card:opacity-0"
                : undefined
            )}
          />

          {/* Secondary image — crossfade on hover */}
          {hasAltImg && (
            <Image
              src={product.images[1]}
              alt=""
              aria-hidden
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover opacity-0 transition-opacity duration-450 ease-in-out group-hover/card:opacity-100"
            />
          )}
        </div>

        {/* Sold out overlay */}
        {isSoldOut && (
          <div className="absolute inset-0 z-20 bg-background/50 flex items-end justify-center pb-14">
            <span className="text-[9px] uppercase tracking-[0.3em] text-foreground-muted">
              Sold Out
            </span>
          </div>
        )}

        {/* ---- Badges — top left ---- */}
        <div className="absolute top-3 left-3 z-30 flex flex-col gap-1.5 pointer-events-none">
          {isNew && (
            <span className="inline-flex bg-foreground text-background text-[9px] uppercase tracking-widest px-1.5 py-0.5">
              New
            </span>
          )}
          {isOnSale && (
            <span className="inline-flex bg-background text-foreground border border-foreground text-[9px] uppercase tracking-widest px-1.5 py-0.5">
              -{savings}%
            </span>
          )}
        </div>

        {/* ---- Wishlist button — top right ---- */}
        <button
          onClick={handleWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "absolute top-2.5 right-2.5 z-30",
            "w-8 h-8 flex items-center justify-center",
            "bg-background/88 backdrop-blur-[3px]",
            "transition-all duration-200 ease-out",
            // Hidden by default, appears on hover — unless already wishlisted
            wishlisted
              ? "opacity-100 scale-100"
              : "opacity-0 scale-75 group-hover/card:opacity-100 group-hover/card:scale-100"
          )}
        >
          <Heart
            strokeWidth={1.5}
            className={cn(
              "w-[15px] h-[15px] transition-colors duration-200",
              wishlisted ? "fill-foreground stroke-foreground" : "stroke-foreground"
            )}
          />
        </button>

        {/* ---- Bottom overlay: sizes + add to cart ---- */}
        {!isSoldOut && (
          <div
            className={cn(
              "absolute bottom-0 inset-x-0 z-30",
              "translate-y-full group-hover/card:translate-y-0",
              "transition-transform duration-380"
            )}
            style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
          >
            {/* Size pills — shown above button if product has sizes */}
            {hasSizes && (
              <div className="flex items-center gap-1 px-3 pb-2 pt-3 bg-gradient-to-t from-background/95 to-transparent">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={(e) => handleSizeSelect(e, size)}
                    className={cn(
                      "h-6 min-w-[28px] px-1.5",
                      "text-[9px] uppercase tracking-widest",
                      "transition-colors duration-150",
                      selectedSize === size
                        ? "bg-foreground text-background"
                        : "bg-background/85 text-foreground hover:bg-background"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            )}

            {/* Add to cart bar */}
            <button
              onClick={handleAddToCart}
              className={cn(
                "relative w-full overflow-hidden",
                "py-3.5 flex items-center justify-center gap-2",
                "text-[10px] uppercase tracking-[0.22em]",
                added
                  ? "bg-foreground/90 text-background"
                  : "bg-foreground text-background hover:bg-primary-hover",
                "transition-colors duration-200"
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {added ? (
                  <motion.span
                    key="added"
                    className="flex items-center gap-1.5"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Check strokeWidth={2} className="w-3 h-3" />
                    Added
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    className="flex items-center gap-1.5"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ShoppingBag strokeWidth={1.5} className="w-3.5 h-3.5" />
                    {hasSizes && !selectedSize ? "Select Size" : "Add to Cart"}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        )}
      </Link>

      {/* ============================================================
          INFO BLOCK
          ============================================================ */}
      <div className="mt-3 flex flex-col gap-1">

        {/* Category */}
        {showCategory && product.category && (
          <p className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle leading-none">
            {product.category}
          </p>
        )}

        {/* Name */}
        <Link
          href={`/shop/${product.slug}`}
          className="block"
          tabIndex={-1}
          aria-hidden
        >
          <p className={cn(
            "text-sm leading-snug line-clamp-1",
            "transition-colors duration-200",
            "group-hover/card:text-foreground-muted"
          )}>
            {product.name}
          </p>
        </Link>

        {/* Price row */}
        <div className="flex items-baseline gap-2">
          <span className={cn(
            "text-sm tabular-nums",
            isOnSale ? "font-medium" : "font-normal"
          )}>
            {formatPrice(salePrice)}
          </span>
          {isOnSale && (
            <span className="text-xs text-foreground-subtle line-through tabular-nums">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* Color swatches */}
        {product.colors.length > 1 && (
          <div className="flex items-center gap-1.5 mt-0.5">
            {product.colors.slice(0, 5).map((color) => (
              <span
                key={color}
                title={color}
                className="w-[11px] h-[11px] rounded-full border border-border-strong flex-shrink-0"
                style={{ backgroundColor: color }}
              />
            ))}
            {product.colors.length > 5 && (
              <span className="text-[10px] text-foreground-subtle leading-none">
                +{product.colors.length - 5}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

/* ============================================================
   SKELETON — shimmer matches card layout exactly
   ============================================================ */

export function ProductCardSkeleton({ showCategory = true }: { showCategory?: boolean }) {
  return (
    <div className="flex flex-col gap-3">
      {/* Image */}
      <div className="aspect-[3/4] skeleton" />
      {/* Info */}
      <div className="flex flex-col gap-2 mt-0.5">
        {showCategory && <div className="skeleton h-2.5 w-16" />}
        <div className="skeleton h-3.5 w-3/4" />
        <div className="skeleton h-3 w-1/3" />
        {/* Color dots */}
        <div className="flex gap-1.5 mt-0.5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="skeleton w-2.5 h-2.5 rounded-full" />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ============================================================
   PRODUCT GRID
   ============================================================ */

interface ProductGridProps {
  products: Product[]
  priority?: number
  columns?: 2 | 3 | 4
  className?: string
  onAddToCart?: (product: Product, size?: string) => void
  onWishlistToggle?: (id: string, active: boolean) => void
  wishlistedIds?: string[]
}

export function ProductGrid({
  products,
  priority = 4,
  columns = 4,
  className,
  onAddToCart,
  onWishlistToggle,
  wishlistedIds = [],
}: ProductGridProps) {
  const gridClass = {
    2: "grid-cols-2",
    3: "grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
  }[columns]

  return (
    <motion.div
      className={cn(
        "grid gap-x-4 gap-y-10 md:gap-x-5 md:gap-y-14",
        gridClass,
        className
      )}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden:  {},
        visible: { transition: { staggerChildren: 0.07 } },
      }}
    >
      {products.map((product, i) => (
        <motion.div
          key={product.id}
          variants={{
            hidden:  { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
            },
          }}
        >
          <ProductCard
            product={product}
            priority={i < priority}
            onAddToCart={onAddToCart}
            onWishlistToggle={onWishlistToggle}
            isWishlisted={wishlistedIds.includes(product.id)}
          />
        </motion.div>
      ))}
    </motion.div>
  )
}

/* ============================================================
   PRODUCT GRID SKELETON
   ============================================================ */

export function ProductGridSkeleton({
  count = 8,
  columns = 4,
}: {
  count?: number
  columns?: 2 | 3 | 4
}) {
  const gridClass = {
    2: "grid-cols-2",
    3: "grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
  }[columns]

  return (
    <div
      className={cn(
        "grid gap-x-4 gap-y-10 md:gap-x-5 md:gap-y-14",
        gridClass
      )}
    >
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}
