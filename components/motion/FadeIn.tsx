"use client"

import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion"
import { cn } from "@/utils/cn"

/* ============================================================
   FadeIn — fade + slide on viewport entry
   ============================================================ */

type Direction = "up" | "down" | "left" | "right" | "none"

// Pre-created motion elements — avoids deprecated motion() call
const motionEl = {
  div:     motion.div,
  section: motion.section,
  article: motion.article,
  main:    motion.main,
  header:  motion.header,
  footer:  motion.footer,
  nav:     motion.nav,
  ul:      motion.ul,
  li:      motion.li,
  p:       motion.p,
  span:    motion.span,
  h1:      motion.h1,
  h2:      motion.h2,
  h3:      motion.h3,
  h4:      motion.h4,
  aside:   motion.aside,
} as const

type MotionEl = keyof typeof motionEl

interface FadeInProps {
  children: React.ReactNode
  delay?:     number
  duration?:  number
  distance?:  number
  direction?: Direction
  once?:      boolean
  margin?:    string
  as?:        MotionEl
  className?: string
}

const EASE = [0.16, 1, 0.3, 1] as const

function getOffset(direction: Direction, distance: number) {
  switch (direction) {
    case "up":    return { x: 0,         y: distance  }
    case "down":  return { x: 0,         y: -distance }
    case "left":  return { x: distance,  y: 0         }
    case "right": return { x: -distance, y: 0         }
    case "none":  return { x: 0,         y: 0         }
  }
}

export function FadeIn({
  children,
  delay     = 0,
  duration  = 0.6,
  distance  = 20,
  direction = "up",
  once      = true,
  margin    = "-80px",
  as        = "div",
  className,
}: FadeInProps) {
  const reduceMotion = useReducedMotion()
  const offset = reduceMotion ? { x: 0, y: 0 } : getOffset(direction, distance)
  const Tag = motionEl[as]

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

/* ---- FadeInGroup — multiple children as one unit ---- */

interface FadeInGroupProps {
  children:   React.ReactNode
  delay?:     number
  className?: string
}

export function FadeInGroup({ children, delay = 0, className }: FadeInGroupProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
