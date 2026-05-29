"use client"

import { motion, useReducedMotion } from "framer-motion"
import { useState } from "react"
import { cn } from "@/utils/cn"

/* ============================================================
   Marquee

   Infinite horizontal scrolling band.
   Essential luxury fashion pattern — used by Zara, The Row,
   SSStutter for collection names, brand slogans, press quotes.

   How it works:
   - Items are duplicated (original + copy) side-by-side
   - The strip translates from x:0 → x:-50% (one full copy width)
   - At -50%, it snaps back to 0 seamlessly
   - This creates a perfect infinite loop

   Pause on hover: yes (default)
   Direction: left (default) or right

   Usage:

   // Text items
   <Marquee items={["New Arrivals", "SS 2025", "Free Shipping"]} />

   // Slower, elegant
   <Marquee
     items={["New Collection", "Shop Now"]}
     speed={35}
     separator="✦"
     className="border-y border-border py-4"
   />

   // Reverse direction (e.g., second row going opposite)
   <Marquee items={[...]} direction="right" speed={28} />

   // Custom React nodes as items
   <Marquee speed={20}>
     <img src="/logo-1.svg" />
     <img src="/logo-2.svg" />
   </Marquee>
   ============================================================ */

interface MarqueeProps {
  // Either pass string items OR children
  items?: string[]
  children?: React.ReactNode
  speed?: number      // seconds for one full loop (higher = slower)
  direction?: "left" | "right"
  separator?: string  // between text items
  pauseOnHover?: boolean
  gap?: string        // Tailwind gap class between items
  className?: string  // wrapper className
  itemClassName?: string
}

export function Marquee({
  items,
  children,
  speed = 25,
  direction = "left",
  separator = "—",
  pauseOnHover = true,
  gap = "gap-8 md:gap-12",
  className,
  itemClassName,
}: MarqueeProps) {
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()

  // Build the content to render (string items or custom children)
  const Content = items ? (
    <>
      {items.map((item, i) => (
        <span key={i} className={cn("flex items-center shrink-0", gap, itemClassName)}>
          <span>{item}</span>
          <span className="text-foreground-subtle opacity-60 select-none">
            {separator}
          </span>
        </span>
      ))}
    </>
  ) : (
    <span className={cn("flex items-center shrink-0", gap)}>{children}</span>
  )

  const animate = reduceMotion
    ? {}
    : {
        x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
      }

  const transition = {
    x: {
      duration: speed,
      repeat: Infinity,
      ease: "linear",
      ...(paused && { playState: "paused" }),
    },
  }

  return (
    <div
      className={cn("flex overflow-hidden whitespace-nowrap select-none", className)}
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
      aria-hidden    // decorative — not for screen readers
    >
      <motion.div
        className={cn("flex shrink-0", gap)}
        animate={animate}
        transition={transition}
        style={{
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {/* First copy */}
        {Content}
        {/* Second copy — seamless loop */}
        {Content}
      </motion.div>
    </div>
  )
}

/* ============================================================
   MarqueeBand

   Pre-styled Marquee wrapped in a horizontal band.
   Common as a section separator or promotional strip.

   Usage:
   <MarqueeBand
     items={["Free Shipping Over 500K", "New Drop Every Friday", "SS 2025 Now Live"]}
   />
   ============================================================ */

interface MarqueeBandProps {
  items: string[]
  separator?: string
  speed?: number
  className?: string
  tone?: "default" | "inverse"
}

export function MarqueeBand({
  items,
  separator = "✦",
  speed = 30,
  className,
  tone = "default",
}: MarqueeBandProps) {
  const isInverse = tone === "inverse"

  return (
    <div
      className={cn(
        "border-y border-border py-3.5 overflow-hidden",
        isInverse ? "bg-foreground text-background border-foreground" : "bg-background",
        className
      )}
    >
      <Marquee
        items={items}
        separator={separator}
        speed={speed}
        gap="gap-6 md:gap-10"
        itemClassName={cn(
          "text-[10px] uppercase tracking-[0.22em]",
          isInverse ? "text-background/70" : "text-foreground-muted"
        )}
      />
    </div>
  )
}
