# Motion Primitives — Usage Guide

Import everything from the barrel:
```tsx
import {
  FadeIn, FadeInGroup,
  Stagger, StaggerItem, StaggerList,
  TextReveal, TextRevealLines, CountUp,
  Marquee, MarqueeBand,
  Magnetic, MagneticArrow,
} from "@/components/motion"
```

---

## FadeIn — sections, images, cards

```tsx
// Default: fade up 20px
<FadeIn>
  <p>Appears when scrolled into view</p>
</FadeIn>

// With delay chain (manual stagger for small groups)
<FadeIn delay={0}>   <SectionHeader ... /> </FadeIn>
<FadeIn delay={0.15}><ProductGrid ... />   </FadeIn>

// Directional
<FadeIn direction="left"  distance={32}><Image ... /></FadeIn>
<FadeIn direction="right" distance={32}><Text ...  /></FadeIn>

// Render as semantic element
<FadeIn as="section" className="py-20">...</FadeIn>
```

---

## Stagger — grids and lists

```tsx
// Product grid with stagger
<Stagger className="grid grid-cols-4 gap-6">
  {products.map(p => (
    <StaggerItem key={p.id}>
      <ProductCard product={p} />
    </StaggerItem>
  ))}
</Stagger>

// Nav links (faster stagger)
<Stagger delay={0.04} initialDelay={0.1} className="flex gap-8">
  {links.map(link => (
    <StaggerItem key={link.href} as="li">
      <NavLink ... />
    </StaggerItem>
  ))}
</Stagger>

// Convenience wrapper (no manual StaggerItem needed)
<StaggerList
  items={products}
  className="grid grid-cols-4 gap-6"
  renderItem={(p) => <ProductCard product={p} />}
  keyExtractor={(p) => p.id}
/>
```

---

## TextReveal — headings, campaign copy

```tsx
// Hero heading — word by word
<TextReveal
  text="Dressed in Nothing Extra"
  as="h1"
  className="type-display-lg"
/>

// With delay (after page loads)
<TextReveal text="SS 2025 Collection" delay={0.3} as="h2" />

// Character-level (logos, single words)
<TextReveal text="DRIP" mode="char" stagger={0.08} as="h1"
  className="text-8xl tracking-ultra" />

// Multi-line with line-by-line reveal
<TextRevealLines
  lines={["Dressed in", "Nothing Extra"]}
  as="h1"
  className="type-display-xl"
/>

// CountUp for stats
<CountUp value={2500} suffix="+ customers" className="type-display-sm" />
```

---

## Marquee — promo bands, scrolling text

```tsx
// Simple text marquee
<Marquee items={["New Arrivals", "SS 2025", "Free Shipping Over ₫500K"]} />

// Full promotional band (pre-styled)
<MarqueeBand
  items={["Free Shipping Over ₫500K", "New Drop Every Friday", "SS 2025 Now Live"]}
  separator="✦"
  speed={30}
/>

// Inverse (black band)
<MarqueeBand
  items={["Exclusive Members Only", "Early Access", "Free Returns"]}
  tone="inverse"
/>

// Two rows going opposite directions (common fashion pattern)
<MarqueeBand items={collection1} speed={25} />
<MarqueeBand items={collection2} speed={20} className="border-t-0" />
```

---

## Magnetic — CTA buttons, nav links

```tsx
// Wrap any button or CTA
<Magnetic>
  <Button size="lg">Shop Now</Button>
</Magnetic>

// Custom strength
<Magnetic strength={0.25}>
  <Button variant="secondary">View Collection</Button>
</Magnetic>

// Arrow that follows cursor more than text
<div className="flex items-center gap-3">
  <span className="type-ui">Shop Collection</span>
  <MagneticArrow>
    <ArrowRight strokeWidth={1.5} className="w-4 h-4" />
  </MagneticArrow>
</div>
```

---

## Parallax — images (via hook)

```tsx
import { useParallax } from "@/hooks/useParallax"
import { motion } from "framer-motion"

function HeroImage() {
  const { ref, y } = useParallax(0.12) // 12% parallax speed

  return (
    <div className="overflow-hidden" ref={ref as any}>
      <motion.div style={{ y }}>
        <Image src="..." alt="..." fill className="object-cover" />
      </motion.div>
    </div>
  )
}
```

---

## Page Transition

Automatic via `app/template.tsx` — no setup needed.
Every page fades in with y:8→0 on navigation.

---

## Animation Rules (do not break)

| Rule | Reason |
|------|--------|
| No spring/bounce on content reveals | Feels playful, not premium |
| `once: true` on viewport animations | Animating on scroll-back is annoying |
| Max stagger: 100ms between items | Longer feels broken |
| Opacity always 0→1, never 1→0 on enter | Reveals feel natural |
| y offset max 24px | More = feels like a jump |
| Duration max 800ms for reveals | Longer = sluggish |
| Magnetic strength max 0.35 | More = nauseous on fast moves |
| Always check `useReducedMotion()` | Accessibility |
