"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState, useCallback, useRef } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { cn } from "@/utils/cn"

/* ============================================================
   TYPES
   ============================================================ */

export interface HeroSlide {
  id: string
  image: string
  imageMobile?: string
  imagePosition?: string        // CSS object-position, e.g. "center top"
  eyebrow?: string              // tiny label above headline
  headline: string              // use \n for intentional line breaks
  cta?: { label: string; href: string }
  tone?: "light" | "dark"      // "light" = white text over dark image (default)
}

interface HeroSectionProps {
  slides: HeroSlide[]
  interval?: number             // ms between slides, default 7000
  className?: string
}

/* ============================================================
   ANIMATION VARIANTS
   ============================================================ */

const EASE_EXPO = [0.16, 1, 0.3, 1] as const

const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
  exit:    { opacity: 0, transition: { duration: 0.2, ease: "easeIn" } },
}

const itemVariant = (yOffset = 20) => ({
  hidden:  { opacity: 0, y: yOffset },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_EXPO } },
})

/* ============================================================
   HERO SECTION
   ============================================================ */

export function HeroSection({
  slides,
  interval = 7000,
  className,
}: HeroSectionProps) {
  const [index, setIndex]   = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion        = useReducedMotion()
  const timerRef            = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

  const advance = useCallback(() => {
    setIndex((prev) => (prev + 1) % slides.length)
  }, [slides.length])

  // Auto-advance
  useEffect(() => {
    if (paused || slides.length <= 1 || reduceMotion) return
    timerRef.current = setInterval(advance, interval)
    return () => clearInterval(timerRef.current)
  }, [paused, advance, interval, slides.length, reduceMotion])

  const slide   = slides[index]
  const isLight = slide.tone !== "dark"

  // Theme-aware color helpers
  const fg      = isLight ? "text-white"           : "text-foreground"
  const fgMuted = isLight ? "text-white/55"        : "text-foreground-muted"
  const bar     = isLight ? "bg-white/25"          : "bg-foreground/15"
  const barFill = isLight ? "bg-white"             : "bg-foreground"
  const line    = isLight ? "bg-white"             : "bg-foreground"

  return (
    <section
      aria-label="Hero"
      className={cn(
        "relative h-[100dvh] min-h-[560px] w-full overflow-hidden",
        // fallback bg while image loads
        isLight ? "bg-neutral-900" : "bg-neutral-100",
        className
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >

      {/* ============================================================
          LAYER 1 — IMAGES (crossfade + Ken Burns)
          ============================================================ */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`img-${slide.id}`}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.01 : 1.6, ease: "easeInOut" }}
        >
          {/* Ken Burns — slow zoom across full slide duration */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.0 }}
            animate={{ scale: reduceMotion ? 1.0 : 1.07 }}
            transition={{ duration: interval / 1000, ease: "linear" }}
          >
            <Image
              src={slide.image}
              alt=""
              aria-hidden
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: slide.imagePosition ?? "center center" }}
              quality={90}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* ============================================================
          LAYER 2 — GRAIN TEXTURE (analog feel)
          ============================================================ */}
      <div
        aria-hidden
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "256px 256px",
          opacity: 0.038,
          mixBlendMode: "overlay",
        }}
      />

      {/* ============================================================
          LAYER 3 — GRADIENT (bottom text legibility)
          ============================================================ */}
      <div
        aria-hidden
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: isLight
            ? "linear-gradient(to top, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.18) 38%, rgba(0,0,0,0.04) 65%, transparent 85%)"
            : "linear-gradient(to top, rgba(255,255,255,0.5) 0%, transparent 60%)",
        }}
      />

      {/* ============================================================
          LAYER 4 — CONTENT
          ============================================================ */}
      <div className="absolute inset-0 z-20 pointer-events-none">

        {/* ---- Slide counter — top right ---- */}
        <div className="absolute top-7 right-6 sm:right-10">
          <motion.span
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className={cn("text-[10px] tracking-[0.22em] uppercase tabular-nums", fgMuted)}
          >
            {String(index + 1).padStart(2, "0")}
            <span className="mx-2 opacity-40">/</span>
            {String(slides.length).padStart(2, "0")}
          </motion.span>
        </div>

        {/* ---- Main text block — bottom left ---- */}
        <div className="absolute inset-x-0 bottom-0">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pb-[88px] md:pb-24">

            <AnimatePresence mode="wait">
              <motion.div
                key={`text-${slide.id}`}
                className="flex flex-col gap-4 md:gap-5 max-w-[720px]"
                variants={stagger}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {/* Eyebrow */}
                {slide.eyebrow && (
                  <motion.p
                    variants={itemVariant(10)}
                    className={cn(
                      "text-[10px] uppercase tracking-[0.32em]",
                      fgMuted
                    )}
                  >
                    {slide.eyebrow}
                  </motion.p>
                )}

                {/* Headline — the centrepiece */}
                <motion.h1
                  variants={itemVariant(28)}
                  className={cn(
                    "font-display font-light",
                    "text-[clamp(2.8rem,8vw,5.5rem)]",
                    "leading-[0.90] tracking-[-0.02em]",
                    fg
                  )}
                  style={{ whiteSpace: "pre-line" }}
                >
                  {slide.headline}
                </motion.h1>

                {/* CTA — expanding line style */}
                {slide.cta && (
                  <motion.div
                    variants={itemVariant(12)}
                    className="pt-1 pointer-events-auto"
                  >
                    <Link
                      href={slide.cta.href}
                      className={cn(
                        "group inline-flex items-center gap-3.5",
                        "focus-visible:outline-none focus-visible:ring-1",
                        fg
                      )}
                    >
                      <span className="text-[10px] uppercase tracking-[0.28em]">
                        {slide.cta.label}
                      </span>
                      <span
                        className={cn(
                          "block h-px w-9",
                          "transition-all duration-500 ease-out",
                          "group-hover:w-20",
                          line
                        )}
                      />
                    </Link>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* ---- Progress bars / slide nav ---- */}
            {slides.length > 1 && (
              <div
                className="flex items-center gap-2.5 mt-9 md:mt-11 pointer-events-auto"
                role="tablist"
                aria-label="Slides"
              >
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Slide ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "relative h-[1.5px] flex-1 max-w-[52px] overflow-hidden",
                      "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60",
                      bar
                    )}
                  >
                    {i === index && (
                      <motion.span
                        key={`bar-${index}`}
                        className={cn("absolute inset-y-0 left-0", barFill)}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{
                          duration: interval / 1000,
                          ease: "linear",
                        }}
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ---- Scroll indicator — bottom center ---- */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5">
          <span className={cn("text-[8px] uppercase tracking-[0.3em]", fgMuted)}>
            Scroll
          </span>
          <div
            className="relative w-px h-8 overflow-hidden"
            style={{
              background: isLight
                ? "rgba(255,255,255,0.15)"
                : "rgba(0,0,0,0.10)",
            }}
          >
            <motion.div
              className={cn("absolute left-0 w-full", barFill)}
              style={{ height: "40%", opacity: isLight ? 0.7 : 0.5 }}
              animate={{ y: ["-100%", "260%"] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
                repeatDelay: 0.6,
              }}
            />
          </div>
        </div>

      </div>
    </section>
  )
}

/* ============================================================
   USAGE — paste into app/page.tsx (homepage)

   import { HeroSection } from "@/components/layout/HeroSection"

   const slides = [
     {
       id: "s1",
       image: "/images/hero/campaign-01.jpg",
       imageMobile: "/images/hero/campaign-01-mobile.jpg",
       eyebrow: "New Collection — SS 2025",
       headline: "Dressed in\nNothing Extra",
       cta: { label: "Shop Collection", href: "/shop?collection=ss25" },
       tone: "light",
       imagePosition: "center top",
     },
     {
       id: "s2",
       image: "/images/hero/campaign-02.jpg",
       eyebrow: "The Essentials Edit",
       headline: "Less is\nEverything",
       cta: { label: "Explore Now", href: "/shop" },
       tone: "light",
     },
     {
       id: "s3",
       image: "/images/hero/campaign-03.jpg",
       eyebrow: "Best Sellers",
       headline: "Shape\nof Now",
       cta: { label: "View All", href: "/shop" },
       tone: "dark",
       imagePosition: "center 20%",
     },
   ]

   <HeroSection slides={slides} interval={7000} />
   ============================================================ */
