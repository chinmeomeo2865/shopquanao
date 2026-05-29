/* ============================================================
   DESIGN SYSTEM TOKENS
   Single source of truth for all design decisions.
   Import this wherever you need Framer Motion variants,
   spacing classes, or grid patterns.
   ============================================================ */

// --- Animation ---

export const duration = {
  instant: 0.1,   // 100ms — micro interactions (checkbox tick)
  fast:    0.15,  // 150ms — tooltips, small fades
  base:    0.2,   // 200ms — hover states, color transitions
  slow:    0.3,   // 300ms — modals, drawers
  slower:  0.5,   // 500ms — page sections, image zooms
  page:    0.7,   // 700ms — page transitions
} as const

export const ease = {
  out:     [0.0,  0.0, 0.2, 1.0] as const,   // standard ease-out
  outExpo: [0.16, 1.0, 0.3, 1.0] as const,   // snappy, premium feel
  outQuart:[0.25, 1.0, 0.5, 1.0] as const,   // smooth editorial
  inOut:   [0.76, 0.0, 0.24, 1.0] as const,  // deliberate transitions
} as const

// Shorthand — import this directly into Framer Motion transition objects
// e.g. transition={{ duration: 0.6, ease: EASE }}
export const EASE      = [0.16, 1.0, 0.3, 1.0] as const  // outExpo — default for all reveals
export const EASE_SOFT = [0.25, 1.0, 0.5, 1.0] as const  // outQuart — smoother, larger elements

// Framer Motion reusable variants
export const variants = {
  fadeIn: {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { duration: duration.slow, ease: ease.out } },
  },
  slideUp: {
    hidden:  { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.outExpo } },
  },
  slideDown: {
    hidden:  { opacity: 0, y: -12 },
    visible: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.outExpo } },
  },
  slideInRight: {
    hidden:  { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0, transition: { duration: duration.slow, ease: ease.outExpo } },
  },
  scaleIn: {
    hidden:  { opacity: 0, scale: 0.97 },
    visible: { opacity: 1, scale: 1, transition: { duration: duration.slow, ease: ease.outExpo } },
  },
  // Use on parent container for stagger effect
  stagger: {
    hidden:  {},
    visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
  },
  staggerFast: {
    hidden:  {},
    visible: { transition: { staggerChildren: 0.04 } },
  },
} as const

// --- Spacing system ---
//
// Luxury fashion spacing philosophy:
//   "When in doubt, add more space."
//   "Crowded = cheap. Breathing = premium."
//
// Vertical rhythm (4px base):
//   xs  = 4px   — icon/label tight coupling
//   sm  = 8px   — related element pairs
//   md  = 16px  — standard gap
//   lg  = 24px  — between distinct elements
//   xl  = 40px  — between component groups
//   2xl = 64px  — between sections (mobile)
//   3xl = 96px  — section padding (desktop min)
//   4xl = 128px — generous section padding
//   5xl = 192px — editorial/hero sections

export const space = {
  // Element-level: between tightly related items
  element: {
    xs: "gap-1",     //  4px — icon + text
    sm: "gap-2",     //  8px — badge rows, dot groups
    md: "gap-3",     // 12px — label + value
    lg: "gap-4",     // 16px — standard element gap
    xl: "gap-6",     // 24px — between form fields
  },

  // Component-level: between components within a section
  component: {
    sm: "gap-8",     //  32px — card + meta below
    md: "gap-10",    //  40px — product grid row gap
    lg: "gap-14",    //  56px — between content blocks
    xl: "gap-20",    //  80px — between major blocks
  },

  // Section-level: vertical padding on sections
  section: {
    xs:  "py-16 md:py-24",                  //  64/96px   — compact (banners)
    sm:  "py-20 md:py-28",                  //  80/112px  — secondary sections
    md:  "py-24 md:py-36",                  //  96/144px  — standard ← default
    lg:  "py-28 md:py-44 lg:py-52",         // 112/176/208px — feature sections
    xl:  "py-32 md:py-52 lg:py-64",         // 128/208/256px — editorial
    "2xl": "py-40 md:py-64 lg:py-80",       // 160/256/320px — campaign-level
  },

  // Section header bottom margin (space before content begins)
  sectionHeader: {
    sm: "mb-10 md:mb-14",    // 40/56px — compact
    md: "mb-14 md:mb-20",    // 56/80px — standard ← default
    lg: "mb-16 md:mb-24",    // 64/96px — editorial sections
  },

  // Container horizontal gutter (px at breakpoints)
  // Mobile: 20px | Tablet: 32px | Desktop: 48px | XL: 64px
  gutter: "px-5 sm:px-8 lg:px-12 xl:px-16",
} as const

// --- Container ---

export const container = {
  prose:   "max-w-xl   mx-auto px-5 sm:px-8 lg:px-12 xl:px-16",    // 576px — body text
  narrow:  "max-w-3xl  mx-auto px-5 sm:px-8 lg:px-12 xl:px-16",    // 768px — forms
  default: "max-w-7xl  mx-auto px-5 sm:px-8 lg:px-12 xl:px-16",    // 1280px — content
  wide:    "max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12 xl:px-16", // 1536px — editorial
  full:    "w-full     px-5 sm:px-8 lg:px-12 xl:px-16",             // no max-width
} as const

// --- Grids ---
//
// Gap values are intentionally generous:
// Product grids: x-gap 16-24px, y-gap 40-56px
// Editorial grids: x-gap 24-32px, y-gap 48-64px

export const grid = {
  // Product grids — shop page
  product4: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-5 md:gap-y-16",
  product3: "grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12 md:gap-x-6 md:gap-y-16",
  product2: "grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 md:gap-y-16",

  // Editorial grids — landing pages
  editorial2: "grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10",
  editorial3: "grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 lg:gap-8",

  // Masonry — lookbook
  masonry2: "columns-2 gap-3 md:gap-4",
  masonry3: "columns-2 md:columns-3 gap-3 md:gap-4",
} as const

// --- Typography ---
//
// Use CSS utility classes from globals.css (.type-display-xl, .type-body, etc.)
// These constants are for Tailwind className strings when CSS class approach
// doesn't work (e.g., dynamic className construction).

export const type = {
  display: {
    xl: "font-display text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-light tracking-tighter leading-[0.88]",
    lg: "font-display text-5xl sm:text-6xl lg:text-7xl font-light tracking-tighter leading-[0.90]",
    md: "font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[0.92]",
    sm: "font-display text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-[1.00]",
  },
  heading: {
    lg: "text-2xl sm:text-3xl md:text-4xl font-light tracking-tight leading-[1.08]",
    md: "text-xl sm:text-2xl md:text-3xl font-light tracking-tight leading-[1.1]",
    sm: "text-lg sm:text-xl font-light leading-[1.2]",
  },
  body: {
    lg: "text-base leading-[1.85] text-foreground-muted",
    md: "text-sm  leading-[1.8]  text-foreground-muted",
    sm: "text-xs  leading-[1.7]  text-foreground-subtle",
  },
  eyebrow: "text-[10px] uppercase tracking-[0.3em] text-foreground-subtle leading-none",
  ui:      "text-[10px] uppercase tracking-[0.22em]",
  price:   "text-sm font-medium tabular-nums tracking-tight",
} as const

// --- Visual Hierarchy Guide ---
//
// Page structure (top to bottom):
//
// 1. HERO         — full viewport, Section xl/2xl, no container padding
// 2. LEAD         — first above-fold section, Section lg, prominent heading
// 3. FEATURE      — primary content (product grid, editorial), Section md
// 4. SECONDARY    — supporting content, Section sm
// 5. TERTIARY     — banners, small promos, Section xs
// 6. FOOTER       — py-16 md:py-20
//
// Never place two sections of the same size back-to-back.
// Alternate: lg → md → sm → md → lg (creates breathing rhythm).

export const shadow = {
  none: "shadow-none",
  xs:   "shadow-xs",
  sm:   "shadow-sm",
  md:   "shadow-md",
  lg:   "shadow-lg",
  xl:   "shadow-xl",
} as const

// --- Nav ---

export const NAV_HEIGHT = "h-16 lg:h-[72px]"
export const NAV_LINKS = [
  { label: "New In",      href: "/shop?sort=newest" },
  { label: "Shop",        href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Sale",        href: "/shop?sale=true" },
] as const
