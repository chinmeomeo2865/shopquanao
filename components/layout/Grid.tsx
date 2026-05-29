"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { cn } from "@/utils/cn"
import { EASE } from "@/design-system/tokens"

/* ============================================================
   EDITORIAL GRID PATTERNS

   Layout primitives for fashion content sections.
   Each pattern reflects a real luxury fashion brand layout.

   Patterns:
   ┌──────────────────────────────────────────────────────┐
   │  EditorialSplit   — image + text, 50/50 or 60/40    │
   │  EditorialTrio    — 3-column editorial               │
   │  BentoGrid        — asymmetric image mosaic         │
   │  FeatureRow       — full-width horizontal band       │
   │  MasonryGrid      — Pinterest-style staggered grid  │
   └──────────────────────────────────────────────────────┘
   ============================================================ */

/* ============================================================
   EDITORIAL SPLIT
   Most common luxury fashion layout:
   [Image 55-60%] [Content 40-45%]

   Used for: campaigns, collection highlights, brand story
   Reference: Zara, The Row, Acne Studios
   ============================================================ */

interface EditorialSplitProps {
  image: string
  imageAlt?: string
  imagePosition?: "left" | "right"
  ratio?: "half" | "wide-image" | "wide-text"  // 50/50, 60/40, 40/60
  imageObjectPosition?: string
  eyebrow?: string
  heading: string
  body?: string
  cta?: { label: string; href: string }
  headingSize?: "sm" | "md" | "lg"
  className?: string
}

const splitRatios = {
  half:       ["md:col-span-6", "md:col-span-6"],
  "wide-image": ["md:col-span-7", "md:col-span-5"],
  "wide-text":  ["md:col-span-5", "md:col-span-7"],
} as const

const splitHeadings = {
  sm: "text-2xl md:text-3xl lg:text-4xl",
  md: "text-3xl md:text-4xl lg:text-5xl",
  lg: "text-4xl md:text-5xl lg:text-6xl",
}

export function EditorialSplit({
  image,
  imageAlt = "",
  imagePosition = "left",
  ratio = "wide-image",
  imageObjectPosition = "center",
  eyebrow,
  heading,
  body,
  cta,
  headingSize = "md",
  className,
}: EditorialSplitProps) {
  const [imgCols, txtCols] = splitRatios[ratio]
  const isRight = imagePosition === "right"

  const ImageBlock = (
    <div className={cn("relative w-full aspect-[4/5] md:aspect-auto md:min-h-[560px] lg:min-h-[680px]", imgCols)}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, 60vw"
        className="object-cover"
        style={{ objectPosition: imageObjectPosition }}
      />
    </div>
  )

  const TextBlock = (
    <div
      className={cn(
        txtCols,
        "flex items-center",
        // Internal padding — generous, not symmetric
        isRight
          ? "md:pl-16 lg:pl-24 xl:pl-32 md:pr-4 py-12 md:py-0"
          : "md:pr-16 lg:pr-24 xl:pr-32 md:pl-4 py-12 md:py-0"
      )}
    >
      <motion.div
        className="flex flex-col gap-5 max-w-md"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {eyebrow && (
          <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle leading-none">
            {eyebrow}
          </p>
        )}

        <h2 className={cn(
          splitHeadings[headingSize],
          "font-light tracking-tight leading-[1.06]"
        )}>
          {heading}
        </h2>

        {body && (
          <p className="text-sm text-foreground-muted leading-[1.85] max-w-sm">
            {body}
          </p>
        )}

        {cta && (
          <Link
            href={cta.href}
            className="group inline-flex items-center gap-3 text-foreground mt-1"
          >
            <span className="text-[10px] uppercase tracking-[0.25em]">{cta.label}</span>
            <span className="block h-px w-8 bg-foreground transition-all duration-500 ease-out group-hover:w-16" />
          </Link>
        )}
      </motion.div>
    </div>
  )

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-12 md:gap-0", className)}>
      {isRight ? <>{TextBlock}{ImageBlock}</> : <>{ImageBlock}{TextBlock}</>}
    </div>
  )
}

/* ============================================================
   EDITORIAL TRIO
   Three equal-width columns — editorial magazine layout.

   Used for: categories, brand values, collection previews
   Reference: H&M Studio, COS
   ============================================================ */

export interface TrioItem {
  image: string
  label: string
  href: string
  imageObjectPosition?: string
}

interface EditorialTrioProps {
  items: [TrioItem, TrioItem, TrioItem]
  imageAspect?: "portrait" | "square" | "landscape"
  className?: string
}

const trioAspects = {
  portrait:  "aspect-[3/4]",
  square:    "aspect-square",
  landscape: "aspect-[4/3]",
}

export function EditorialTrio({
  items,
  imageAspect = "portrait",
  className,
}: EditorialTrioProps) {
  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5 lg:gap-6", className)}>
      {items.map((item, i) => (
        <motion.div
          key={item.href}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
        >
          <Link href={item.href} className="group block space-y-3">
            <div className={cn(
              "relative overflow-hidden bg-surface",
              trioAspects[imageAspect]
            )}>
              <Image
                src={item.image}
                alt={item.label}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                style={{ objectPosition: item.imageObjectPosition ?? "center" }}
              />
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-foreground-muted
                          group-hover:text-foreground transition-colors duration-200">
              {item.label}
            </p>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}

/* ============================================================
   BENTO GRID
   Asymmetric image mosaic — premium editorial feel.

   Layout:
   ┌────────────────────┬──────────┐
   │                    │  Item 2  │
   │      Item 1        ├──────────┤
   │    (tall/hero)     │  Item 3  │
   │                    ├──────────┤
   ├──────────┬─────────┤  Item 4  │
   │  Item 5  │  Item 6 │          │
   └──────────┴─────────┴──────────┘

   Used for: collection landing, lookbook, shop by mood
   Reference: SSStutter, DirtyCoins
   ============================================================ */

export interface BentoItem {
  image: string
  label?: string
  href: string
  span?: "hero" | "normal" | "wide"  // controls grid placement
  imageObjectPosition?: string
}

interface BentoGridProps {
  items: BentoItem[]   // up to 6 items
  className?: string
}

export function BentoGrid({ items, className }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
        "grid-rows-[auto] auto-rows-[280px] md:auto-rows-[320px] lg:auto-rows-[360px]",
        "gap-3 md:gap-4",
        className
      )}
    >
      {items.map((item, i) => {
        const span = item.span ?? "normal"
        return (
          <motion.div
            key={item.href}
            className={cn(
              "relative overflow-hidden group",
              span === "hero" && "col-span-2 row-span-2",
              span === "wide" && "col-span-2",
            )}
            initial={{ opacity: 0, scale: 0.99 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
          >
            <Link href={item.href} className="block h-full w-full">
              <Image
                src={item.image}
                alt={item.label ?? ""}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                style={{ objectPosition: item.imageObjectPosition ?? "center" }}
              />

              {/* Label overlay — bottom */}
              {item.label && (
                <div className="absolute bottom-0 inset-x-0 p-4
                               bg-gradient-to-t from-black/40 to-transparent
                               translate-y-2 opacity-0
                               group-hover:translate-y-0 group-hover:opacity-100
                               transition-all duration-300 ease-out">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-white">
                    {item.label}
                  </p>
                </div>
              )}
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}

/* ============================================================
   FEATURE ROW
   Full-width horizontal band with image + text overlay.
   Used for: promo banners, campaign announcements.

   Layout modes:
   - "overlay"  — text on top of image (with gradient)
   - "side"     — text beside image (50/50, no overlap)
   ============================================================ */

interface FeatureRowProps {
  image: string
  imageAlt?: string
  eyebrow?: string
  heading: string
  body?: string
  cta?: { label: string; href: string }
  mode?: "overlay" | "side"
  minHeight?: string   // Tailwind class e.g. "min-h-[480px]"
  tone?: "light" | "dark"
  className?: string
}

export function FeatureRow({
  image,
  imageAlt = "",
  eyebrow,
  heading,
  body,
  cta,
  mode = "overlay",
  minHeight = "min-h-[480px] md:min-h-[600px]",
  tone = "light",
  className,
}: FeatureRowProps) {
  const isLight = tone === "light"

  if (mode === "side") {
    return (
      <div className={cn("grid grid-cols-1 md:grid-cols-2", minHeight, className)}>
        <div className="relative">
          <Image src={image} alt={imageAlt} fill sizes="50vw" className="object-cover" />
        </div>
        <div className={cn(
          "flex items-center px-10 md:px-16 lg:px-24 py-16 md:py-0",
          isLight ? "bg-background" : "bg-foreground text-background"
        )}>
          <FeatureRowContent
            eyebrow={eyebrow} heading={heading} body={body} cta={cta} isLight={isLight}
          />
        </div>
      </div>
    )
  }

  return (
    <div className={cn("relative overflow-hidden", minHeight, className)}>
      <Image src={image} alt={imageAlt} fill sizes="100vw" className="object-cover" />
      {/* Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? "linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.15) 60%, transparent)"
            : "linear-gradient(to right, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.2) 60%, transparent)",
        }}
      />
      <div className="relative z-10 flex items-center h-full px-10 md:px-16 lg:px-24 py-16">
        <FeatureRowContent
          eyebrow={eyebrow} heading={heading} body={body} cta={cta} isLight={isLight}
        />
      </div>
    </div>
  )
}

function FeatureRowContent({
  eyebrow, heading, body, cta, isLight,
}: {
  eyebrow?: string; heading: string; body?: string
  cta?: { label: string; href: string }; isLight: boolean
}) {
  const fg      = isLight ? "text-white"     : "text-foreground"
  const fgMuted = isLight ? "text-white/70"  : "text-foreground-muted"

  return (
    <div className="flex flex-col gap-5 max-w-md">
      {eyebrow && (
        <p className={cn("text-[10px] uppercase tracking-[0.3em] leading-none", fgMuted)}>
          {eyebrow}
        </p>
      )}
      <h2 className={cn(
        "text-3xl md:text-4xl lg:text-5xl font-light tracking-tight leading-[1.06]",
        fg
      )}>
        {heading}
      </h2>
      {body && (
        <p className={cn("text-sm leading-[1.8] max-w-xs", fgMuted)}>{body}</p>
      )}
      {cta && (
        <Link href={cta.href} className={cn("group inline-flex items-center gap-3 mt-1", fg)}>
          <span className="text-[10px] uppercase tracking-[0.25em]">{cta.label}</span>
          <span className={cn(
            "block h-px w-8 transition-all duration-500 ease-out group-hover:w-16",
            isLight ? "bg-white" : "bg-foreground"
          )} />
        </Link>
      )}
    </div>
  )
}

/* ============================================================
   MASONRY GRID
   CSS columns masonry — natural height variation.
   Used for: lookbooks, editorial photo stories.
   ============================================================ */

interface MasonryGridProps {
  items: { image: string; href: string; alt?: string }[]
  columns?: 2 | 3 | 4
  gap?: "sm" | "md" | "lg"
  className?: string
}

const masonryGaps = {
  sm: "gap-2",
  md: "gap-3 md:gap-4",
  lg: "gap-4 md:gap-6",
}

const masonryCols = {
  2: "columns-2",
  3: "columns-2 md:columns-3",
  4: "columns-2 md:columns-3 lg:columns-4",
}

export function MasonryGrid({
  items,
  columns = 3,
  gap = "md",
  className,
}: MasonryGridProps) {
  return (
    <div className={cn(masonryCols[columns], masonryGaps[gap], className)}>
      {items.map((item, i) => (
        <Link
          key={item.href + i}
          href={item.href}
          className="group block break-inside-avoid mb-3 md:mb-4 overflow-hidden"
        >
          <Image
            src={item.image}
            alt={item.alt ?? ""}
            width={600}
            height={800}
            className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>
      ))}
    </div>
  )
}
