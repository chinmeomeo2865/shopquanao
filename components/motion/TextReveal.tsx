"use client"

import { motion, useReducedMotion } from "framer-motion"
import { cn } from "@/utils/cn"

/* ============================================================
   TextReveal

   The definitive luxury fashion text animation.
   Each word/line slides up from behind an invisible mask
   (overflow:hidden clip), revealing text like it's being
   printed from behind a curtain.

   Seen on: Bottega Veneta, The Row, Acne Studios, Celine.

   How it works:
   ┌─────────────────────────────────────────────────┐
   │  [invisible overflow:hidden mask per word]      │
   │  ┌───────────┐  ┌────────────┐  ┌────────────┐ │
   │  │  "Dressed"│  │    "in"    │  │  "Nothing" │ │
   │  └───────────┘  └────────────┘  └────────────┘ │
   │       ↑ text slides up from y:110% to y:0       │
   └─────────────────────────────────────────────────┘

   Usage:

   // Word-level reveal (default)
   <TextReveal text="Dressed in Nothing Extra" />

   // As section heading with className
   <TextReveal
     text="The Shape of Now"
     className="type-display-lg"
     delay={0.2}
   />

   // Character-level (slower, very dramatic — use sparingly)
   <TextReveal
     text="DRIP"
     mode="char"
     stagger={0.06}
     className="text-8xl tracking-ultra"
   />

   // Multi-line: pass as array
   <TextReveal
     lines={["Dressed in", "Nothing Extra"]}
     className="type-display-md"
   />
   ============================================================ */

const EASE = [0.16, 1, 0.3, 1] as const

interface TextRevealBaseProps {
  className?: string
  delay?: number       // delay before first word (seconds)
  stagger?: number     // delay between each word/char (seconds)
  duration?: number    // animation duration per unit (seconds)
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div"
}

interface TextRevealProps extends TextRevealBaseProps {
  text: string
  mode?: "word" | "char"
}

interface TextRevealLinesProps extends TextRevealBaseProps {
  lines: string[]
}

/* ---- Word-level reveal ---- */

export function TextReveal({
  text,
  mode = "word",
  className,
  delay = 0,
  stagger,
  duration = 0.75,
  as: Tag = "p",
}: TextRevealProps) {
  const reduceMotion = useReducedMotion()
  const units = mode === "char" ? text.split("") : text.split(" ")
  const defaultStagger = mode === "char" ? 0.03 : 0.05

  if (reduceMotion) {
    const El = Tag
    return <El className={className}>{text}</El>
  }

  return (
    <Tag className={cn("flex flex-wrap", className)} aria-label={text}>
      {units.map((unit, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden"
          aria-hidden
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0.2 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration,
              delay: delay + i * (stagger ?? defaultStagger),
              ease: EASE,
            }}
          >
            {unit}
            {/* Space between words (not between chars) */}
            {mode === "word" && i < units.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/* ---- Multi-line reveal ---- */

export function TextRevealLines({
  lines,
  className,
  delay = 0,
  stagger = 0.12,
  duration = 0.8,
  as: Tag = "div",
}: TextRevealLinesProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    const El = Tag
    return (
      <El className={className}>
        {lines.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </El>
    )
  }

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <div key={i} className="overflow-hidden leading-[1.05]">
          <motion.div
            initial={{ y: "105%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration,
              delay: delay + i * stagger,
              ease: EASE,
            }}
          >
            {line}
          </motion.div>
        </div>
      ))}
    </Tag>
  )
}

/* ============================================================
   CountUp

   Animates a number from 0 to target when it enters viewport.
   Used for stats, product counts, etc.

   Usage:
   <CountUp value={2500} suffix="+" prefix="₫" />
   <CountUp value={98} suffix="% satisfaction" decimals={0} />
   ============================================================ */

import { useMotionValue, useInView, animate } from "framer-motion"
import { useEffect, useRef } from "react"

interface CountUpProps {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  duration?: number   // seconds
  className?: string
}

export function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.8,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const motionValue = useMotionValue(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!inView) return
    const startVal = reduceMotion ? value : 0
    const controls = animate(motionValue, value, {
      duration: reduceMotion ? 0 : duration,
      ease: "easeOut",
      onUpdate(latest) {
        if (!ref.current) return
        ref.current.textContent =
          prefix +
          latest.toFixed(decimals) +
          suffix
      },
    })
    return controls.stop
  }, [inView, value, decimals, duration, prefix, suffix, motionValue, reduceMotion])

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}0{suffix}
    </span>
  )
}
