import { cn } from "@/utils/cn"

/* ============================================================
   CONTAINER

   Luxury fashion horizontal rhythm.
   Padding increases at each breakpoint — never let content
   touch the screen edge on any device.

   Size guide:
   ┌─────────────────────────────────────────────────────┐
   │  prose   — text columns, 640px max (body copy)      │
   │  narrow  — 768px max (checkout, auth, articles)     │
   │  default — 1280px max (main content, product grids) │
   │  wide    — 1536px max (editorial layouts)           │
   │  full    — no max (full-bleed sections)             │
   └─────────────────────────────────────────────────────┘
   ============================================================ */

type ContainerSize = "prose" | "narrow" | "default" | "wide" | "full"

interface ContainerProps {
  children: React.ReactNode
  size?: ContainerSize
  className?: string
  as?: React.ElementType
}

const maxWidths: Record<ContainerSize, string> = {
  prose:   "max-w-xl",          // 576px — body text
  narrow:  "max-w-3xl",         // 768px — forms, checkout
  default: "max-w-7xl",         // 1280px — main content
  wide:    "max-w-screen-2xl",  // 1536px — editorial
  full:    "max-w-none",        // no limit
}

// Horizontal padding: generous at every breakpoint
const GUTTER = "px-5 sm:px-8 lg:px-12 xl:px-16"

export function Container({
  children,
  size = "default",
  className,
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        maxWidths[size],
        "mx-auto w-full",
        GUTTER,
        className
      )}
    >
      {children}
    </Tag>
  )
}

/* ============================================================
   BLEED

   Full-bleed wrapper that escapes a parent Container.
   Use for images or sections that need edge-to-edge treatment
   inside an otherwise padded layout.

   <Container>
     <p>Some text</p>
     <Bleed>
       <Image ... />   ← goes edge to edge
     </Bleed>
     <p>More text</p>
   </Container>
   ============================================================ */

interface BleedProps {
  children: React.ReactNode
  className?: string
}

export function Bleed({ children, className }: BleedProps) {
  return (
    <div
      className={cn(
        "-mx-5 sm:-mx-8 lg:-mx-12 xl:-mx-16",
        className
      )}
    >
      {children}
    </div>
  )
}
