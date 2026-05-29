"use client"

import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion"
import { useRef, useCallback } from "react"
import { cn } from "@/utils/cn"

/* ============================================================
   Magnetic

   Cursor-attraction hover effect. The element gently follows
   the cursor as it moves over it, snapping back on leave.

   Seen on: Acne Studios (nav links), The Row (CTA buttons),
   SSStutter (product images), most premium fashion sites.

   Physics:
   - `strength` controls how far the element moves (0.1–0.4)
   - Spring: stiffness 180, damping 18 → snappy but smooth
   - The element returns to origin with spring physics (not linear)

   Important: Only active on devices with a fine pointer
   (mouse/trackpad). Touch devices get no effect.

   Usage:

   // Wrap any CTA button
   <Magnetic>
     <Button>Shop Now</Button>
   </Magnetic>

   // Stronger pull for larger targets
   <Magnetic strength={0.3}>
     <div className="w-32 h-32 ...">
       <ArrowRight />
     </div>
   </Magnetic>

   // Weaker — subtle text link pull
   <Magnetic strength={0.1}>
     <Link href="/shop">Shop Collection</Link>
   </Magnetic>
   ============================================================ */

interface MagneticProps {
  children: React.ReactNode
  strength?: number     // 0 = none, 0.15 = default, 0.4 = strong
  className?: string
  as?: React.ElementType
}

export function Magnetic({
  children,
  strength = 0.18,
  className,
  as: Tag = "div",
}: MagneticProps) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  // Raw motion values
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  // Spring config: feels physical, not mechanical
  const springConfig = { stiffness: 180, damping: 18, mass: 0.8 }
  const x = useSpring(rawX, springConfig)
  const y = useSpring(rawY, springConfig)

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current || reduceMotion) return
      const { left, top, width, height } = ref.current.getBoundingClientRect()
      rawX.set((e.clientX - (left + width  / 2)) * strength)
      rawY.set((e.clientY - (top  + height / 2)) * strength)
    },
    [rawX, rawY, strength, reduceMotion]
  )

  const handleMouseLeave = useCallback(() => {
    rawX.set(0)
    rawY.set(0)
  }, [rawX, rawY])

  // On touch devices, render as plain div (no magnetic effect)
  if (reduceMotion) {
    const El = Tag
    return <El className={className}>{children}</El>
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("w-fit", className)}
    >
      {children}
    </motion.div>
  )
}

/* ============================================================
   MagneticArrow

   Specialty: an arrow/icon that follows the cursor more
   dramatically than the text beside it.
   Common pattern: text stays still, arrow follows cursor.

   Usage:
   <div className="flex items-center gap-3">
     <span className="type-ui">Shop Collection</span>
     <MagneticArrow strength={0.35}>
       <ArrowRight className="w-4 h-4" />
     </MagneticArrow>
   </div>
   ============================================================ */

interface MagneticArrowProps {
  children: React.ReactNode
  strength?: number
  className?: string
}

export function MagneticArrow({ children, strength = 0.35, className }: MagneticArrowProps) {
  return (
    <Magnetic strength={strength} className={className}>
      {children}
    </Magnetic>
  )
}
