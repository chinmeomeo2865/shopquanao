"use client"

import { motion, useReducedMotion } from "framer-motion"
import { cn } from "@/utils/cn"

const motionEl = {
  div: motion.div, ul: motion.ul, ol: motion.ol,
  section: motion.section, nav: motion.nav, main: motion.main,
  article: motion.article, li: motion.li, aside: motion.aside,
} as const
type MotionEl = keyof typeof motionEl

/* ============================================================
   Stagger + StaggerItem

   Stagger animates children in sequence with a delay between each.
   The parent `<Stagger>` controls timing; children `<StaggerItem>`
   define the per-item animation.

   Luxury tuning:
   - Default delay: 70ms between items (fast enough to feel light)
   - Item animation: fade + 20px rise (same as FadeIn)
   - Triggered once when container enters viewport

   Usage:

   // Basic usage
   <Stagger>
     <StaggerItem>Item 1</StaggerItem>
     <StaggerItem>Item 2</StaggerItem>
     <StaggerItem>Item 3</StaggerItem>
   </Stagger>

   // Custom layout (e.g., grid)
   <Stagger className="grid grid-cols-3 gap-6">
     {products.map(p => (
       <StaggerItem key={p.id}>
         <ProductCard product={p} />
       </StaggerItem>
     ))}
   </Stagger>

   // Faster stagger for many items (e.g., nav links)
   <Stagger delay={0.04} initialDelay={0.1}>
     {links.map(...)}
   </Stagger>
   ============================================================ */

interface StaggerProps {
  children: React.ReactNode
  delay?: number
  initialDelay?: number
  margin?: string
  className?: string
  as?: MotionEl
}

interface StaggerItemProps {
  children: React.ReactNode
  className?: string
  as?: MotionEl
  distance?: number
  duration?: number
}

const EASE_EXPO = [0.16, 1, 0.3, 1]

const containerVariants = (delay: number, initialDelay: number) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: delay,
      delayChildren: initialDelay,
    },
  },
})

const itemVariants = (distance: number, duration: number, reduceMotion: boolean) => ({
  hidden:  { opacity: 0, y: reduceMotion ? 0 : distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration, ease: EASE_EXPO },
  },
})

export function Stagger({
  children,
  delay = 0.07,
  initialDelay = 0.05,
  margin = "-80px",
  className,
  as = "div",
}: StaggerProps) {
  const Tag = motionEl[as]

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin }}
      variants={containerVariants(delay, initialDelay)}
    >
      {children}
    </Tag>
  )
}

export function StaggerItem({
  children,
  className,
  as = "div",
  distance = 20,
  duration = 0.55,
}: StaggerItemProps) {
  const reduceMotion = useReducedMotion()
  const Tag = motionEl[as]

  return (
    <Tag
      className={className}
      variants={itemVariants(distance, duration, !!reduceMotion)}
    >
      {children}
    </Tag>
  )
}

/* ============================================================
   StaggerList

   Convenience wrapper: maps an array of items into
   StaggerItem automatically. Avoids boilerplate in JSX.

   Usage:
   <StaggerList
     items={products}
     className="grid grid-cols-4 gap-6"
     renderItem={(product) => <ProductCard product={product} />}
   />
   ============================================================ */

interface StaggerListProps<T> {
  items: T[]
  renderItem: (item: T, index: number) => React.ReactNode
  keyExtractor?: (item: T, index: number) => string
  itemClassName?: string
  delay?: number
  className?: string
}

export function StaggerList<T>({
  items,
  renderItem,
  keyExtractor,
  itemClassName,
  delay,
  className,
}: StaggerListProps<T>) {
  return (
    <Stagger delay={delay} className={className}>
      {items.map((item, i) => (
        <StaggerItem
          key={keyExtractor ? keyExtractor(item, i) : i}
          className={itemClassName}
        >
          {renderItem(item, i)}
        </StaggerItem>
      ))}
    </Stagger>
  )
}
