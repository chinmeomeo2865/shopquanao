"use client"

import { useRef } from "react"
import { useScroll, useTransform, useSpring, type MotionValue } from "framer-motion"

/* ============================================================
   useParallax

   Subtle parallax offset as an element scrolls through viewport.
   Speed controls how far the element shifts relative to scroll:
     0.1 = very subtle (luxury default)
     0.2 = noticeable
     0.3 = strong

   Usage:
     const { ref, y } = useParallax(0.12)
     <motion.div ref={ref} style={{ y }}>...</motion.div>

   Scroll offset range: element start→end on screen
   Output range:       +speed*100% (entering) → -speed*100% (leaving)
   ============================================================ */

interface UseParallaxOptions {
  speed?: number
  smooth?: boolean   // apply spring smoothing (softer but slightly laggy)
  offset?: [start: string, end: string]
}

export function useParallax(speed = 0.1, options: UseParallaxOptions = {}): {
  ref: React.RefObject<HTMLElement | null>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  y: MotionValue<any>
} {
  const { smooth = false, offset = ["start end", "end start"] } = options
  const ref = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref as React.RefObject<HTMLElement>,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    offset: offset as any,
  })

  const rawY = useTransform(
    scrollYProgress,
    [0, 1],
    [`${speed * 100}%`, `${-speed * 100}%`]
  )

  const springY = useSpring(rawY, { stiffness: 80, damping: 20 })

  return {
    ref,
    y: smooth ? springY : rawY,
  }
}

/* ============================================================
   useScrollReveal

   Returns a 0→1 progress value as the element enters viewport.
   Use with useTransform to build custom scroll-driven animations.

   Usage:
     const { ref, progress } = useScrollReveal()
     const opacity = useTransform(progress, [0, 0.3], [0, 1])
     <motion.div ref={ref} style={{ opacity }}>...</motion.div>
   ============================================================ */

export function useScrollReveal(offset?: [string, string]): {
  ref: React.RefObject<HTMLElement | null>
  progress: MotionValue<number>
} {
  const ref = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref as React.RefObject<HTMLElement>,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    offset: (offset ?? ["start 90%", "end 10%"]) as any,
  })

  return { ref, progress: scrollYProgress }
}
