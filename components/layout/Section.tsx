import { cn } from "@/utils/cn"

/* ============================================================
   VERTICAL SPACING SYSTEM

   Luxury fashion breathing room scale (desktop values).
   Every section gets intentional vertical space — no cramming.

   xs  — 64px/96px   compact utility sections
   sm  — 80px/112px  secondary sections
   md  — 96px/144px  standard content sections ← default
   lg  — 128px/192px primary feature sections
   xl  — 160px/240px hero-adjacent, editorial
   2xl — 200px/320px campaign sections, max breathing

   Rule: section padding is ALWAYS more generous on desktop
   than on mobile. The ratio should be ~1.5–2×.
   ============================================================ */

type SectionSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl"
type SectionBg   = "default" | "subtle" | "surface" | "inverse"

const sizes: Record<SectionSize, string> = {
  xs:  "py-16 md:py-24",
  sm:  "py-20 md:py-28",
  md:  "py-24 md:py-36",
  lg:  "py-28 md:py-44 lg:py-52",
  xl:  "py-32 md:py-52 lg:py-64",
  "2xl": "py-40 md:py-64 lg:py-80",
}

const backgrounds: Record<SectionBg, string> = {
  default: "bg-background",
  subtle:  "bg-background-subtle",
  surface: "bg-surface",
  inverse: "bg-foreground text-background",
}

interface SectionProps {
  children: React.ReactNode
  size?: SectionSize
  bg?: SectionBg
  className?: string
  as?: React.ElementType
  id?: string
}

export function Section({
  children,
  size = "md",
  bg = "default",
  className,
  as: Tag = "section",
  id,
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn(
        sizes[size],
        backgrounds[bg],
        className
      )}
    >
      {children}
    </Tag>
  )
}

/* ============================================================
   SECTION HEADER

   The visual anchor of every section.
   Generous bottom margin creates separation from content.

   Visual hierarchy:
   ┌─────────────────────────────────────────────┐
   │  EYEBROW — 10px, uppercase, muted, 0.3em    │
   │  ↕ gap-3 (12px)                             │
   │  Heading — light weight, editorial scale    │
   │  ↕ gap-4 (16px)                             │
   │  Subheading — sm, muted, max reading width  │
   │  ↕ mb-14/mb-20 (56–80px)                   │
   └─────────────────────────────────────────────┘

   Alignments:
   - left   — editorial, product sections
   - center — campaign banners, brand story
   - split  — heading left, CTA top-right (shop sections)
   ============================================================ */

type HeaderAlign = "left" | "center" | "split"
type HeadingSize = "sm" | "md" | "lg" | "xl"

const headingStyles: Record<HeadingSize, string> = {
  sm: "text-2xl md:text-3xl",
  md: "text-3xl md:text-4xl",
  lg: "text-4xl md:text-5xl",
  xl: "text-5xl md:text-6xl",
}

interface SectionHeaderProps {
  eyebrow?: string
  heading: string
  subheading?: string
  headingSize?: HeadingSize
  align?: HeaderAlign
  // "split" only — CTA appears top right
  cta?: React.ReactNode
  // bottom spacing before content
  spacing?: "sm" | "md" | "lg"
  className?: string
  // makes heading italic — editorial emphasis
  italic?: boolean
}

const spacingBottom: Record<"sm" | "md" | "lg", string> = {
  sm: "mb-10 md:mb-14",
  md: "mb-14 md:mb-20",
  lg: "mb-16 md:mb-24",
}

export function SectionHeader({
  eyebrow,
  heading,
  subheading,
  headingSize = "md",
  align = "left",
  cta,
  spacing = "md",
  className,
  italic = false,
}: SectionHeaderProps) {
  const isSplit  = align === "split"
  const isCenter = align === "center"

  return (
    <div
      className={cn(
        spacingBottom[spacing],
        isSplit && "flex items-end justify-between gap-8",
        className
      )}
    >
      {/* Left / center content */}
      <div
        className={cn(
          "flex flex-col",
          isCenter && "items-center text-center mx-auto",
          isCenter ? "max-w-2xl" : "max-w-2xl"
        )}
      >
        {eyebrow && (
          <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-4 leading-none">
            {eyebrow}
          </p>
        )}

        <h2
          className={cn(
            headingStyles[headingSize],
            "font-light tracking-tight leading-[1.08]",
            italic && "italic",
            subheading && "mb-4"
          )}
        >
          {heading}
        </h2>

        {subheading && (
          <p
            className={cn(
              "text-sm text-foreground-muted leading-[1.8]",
              isCenter ? "max-w-md" : "max-w-sm"
            )}
          >
            {subheading}
          </p>
        )}
      </div>

      {/* Right: CTA (split only) */}
      {isSplit && cta && (
        <div className="shrink-0 pb-1">{cta}</div>
      )}
    </div>
  )
}

/* ============================================================
   DIVIDER

   Thin 1px horizontal rule for major section boundaries.
   Not used between every section — only at major breaks.
   ============================================================ */

interface DividerProps {
  className?: string
  label?: string  // optional centered label: "— New Arrivals —"
}

export function Divider({ className, label }: DividerProps) {
  if (label) {
    return (
      <div className={cn("flex items-center gap-5", className)}>
        <span className="flex-1 h-px bg-border" />
        <span className="text-[9px] uppercase tracking-[0.3em] text-foreground-subtle whitespace-nowrap">
          {label}
        </span>
        <span className="flex-1 h-px bg-border" />
      </div>
    )
  }

  return <hr className={cn("border-t border-border", className)} />
}

/* ============================================================
   STACK

   Vertical stack with consistent gap.
   Use inside sections to space groups of elements.

   gap scale (luxury):
   xs  — gap-6   (24px)
   sm  — gap-8   (32px)
   md  — gap-12  (48px) ← default
   lg  — gap-16  (64px)
   xl  — gap-24  (96px)
   ============================================================ */

type StackGap = "xs" | "sm" | "md" | "lg" | "xl"

const stackGaps: Record<StackGap, string> = {
  xs: "flex flex-col gap-6",
  sm: "flex flex-col gap-8",
  md: "flex flex-col gap-12",
  lg: "flex flex-col gap-16",
  xl: "flex flex-col gap-24",
}

interface StackProps {
  children: React.ReactNode
  gap?: StackGap
  className?: string
  as?: React.ElementType
}

export function Stack({
  children,
  gap = "md",
  className,
  as: Tag = "div",
}: StackProps) {
  return (
    <Tag className={cn(stackGaps[gap], className)}>
      {children}
    </Tag>
  )
}
