import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Section } from "@/components/layout/Section"
import { Container } from "@/components/layout/Container"
import { FadeIn } from "@/components/motion/FadeIn"
import { Stagger, StaggerItem } from "@/components/motion/Stagger"
import { getProducts } from "@/services/products"

export const metadata: Metadata = {
  title: "Collections — CHIN",
  description: "Shop by collection. Essentials, knitwear, outerwear and more.",
}

const COLLECTIONS = [
  {
    slug:     "t-shirts",
    label:    "T-Shirts",
    sub:      "The foundation of every outfit",
    image:    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&q=85&auto=format&fit=crop",
    position: "center top",
    span:     "col-span-2 row-span-2",
  },
  {
    slug:     "outerwear",
    label:    "Outerwear",
    sub:      "Coats, jackets, layers",
    image:    "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=900&q=85&auto=format&fit=crop",
    position: "center top",
    span:     "col-span-1 row-span-1",
  },
  {
    slug:     "knitwear",
    label:    "Knitwear",
    sub:      "Sweaters, cardigans, knits",
    image:    "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=900&q=85&auto=format&fit=crop",
    position: "center",
    span:     "col-span-1 row-span-1",
  },
  {
    slug:     "pants",
    label:    "Pants",
    sub:      "Trousers, denim, shorts",
    image:    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=900&q=85&auto=format&fit=crop",
    position: "center top",
    span:     "col-span-1 row-span-1",
  },
  {
    slug:     "shirts",
    label:    "Shirts",
    sub:      "Linen, oxford, overshirts",
    image:    "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=900&q=85&auto=format&fit=crop",
    position: "center",
    span:     "col-span-1 row-span-1",
  },
]

export default async function CollectionsPage() {
  const [newest, sale] = await Promise.all([
    getProducts({ sort: "newest", limit: 1 }),
    getProducts({ sale: true, limit: 1 }),
  ])

  return (
    <main>
      {/* Header */}
      <div className="border-b border-border">
        <Container>
          <div className="py-14 md:py-20">
            <FadeIn>
              <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-3">CHIN</p>
              <h1 className="text-4xl md:text-6xl font-light tracking-tight">Collections</h1>
              <p className="text-sm text-foreground-muted mt-4 max-w-sm leading-relaxed">
                Each piece designed to work with everything you already own.
              </p>
            </FadeIn>
          </div>
        </Container>
      </div>

      {/* Bento grid */}
      <Section size="md">
        <Container>
          <Stagger className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">

            {/* Large featured tile — T-Shirts */}
            <StaggerItem className="col-span-2 md:col-span-2 row-span-2">
              <Link href="/shop?category=t-shirts" className="group relative block aspect-[4/3] md:aspect-[3/2] overflow-hidden bg-surface">
                <Image
                  src={COLLECTIONS[0].image}
                  alt={COLLECTIONS[0].label}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 md:p-8">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-white/70 mb-1">{COLLECTIONS[0].sub}</p>
                  <h2 className="text-2xl md:text-3xl font-light text-white tracking-tight">{COLLECTIONS[0].label}</h2>
                  <span className="mt-3 inline-block text-[10px] uppercase tracking-[0.22em] text-white/80 border-b border-white/40 pb-px transition-colors group-hover:text-white group-hover:border-white">
                    Shop Now →
                  </span>
                </div>
              </Link>
            </StaggerItem>

            {/* Remaining 4 tiles */}
            {COLLECTIONS.slice(1).map(col => (
              <StaggerItem key={col.slug}>
                <Link href={`/shop?category=${col.slug}`} className="group relative block aspect-square overflow-hidden bg-surface">
                  <Image
                    src={col.image}
                    alt={col.label}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    style={{ objectPosition: col.position }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4 md:p-5">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-white/60 mb-0.5">{col.sub}</p>
                    <h2 className="text-base md:text-lg font-light text-white tracking-tight">{col.label}</h2>
                  </div>
                </Link>
              </StaggerItem>
            ))}

          </Stagger>
        </Container>
      </Section>

      {/* Divider — Quick links */}
      <Section size="sm" bg="subtle">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {[
              { label: "New In",   href: "/shop?sort=newest" },
              { label: "Sale",     href: "/shop?sale=true" },
              { label: "Men",      href: "/shop?gender=male" },
              { label: "Women",    href: "/shop?gender=female" },
              { label: "Unisex",   href: "/shop?gender=unisex" },
              { label: "All",      href: "/shop" },
            ].map(l => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[10px] uppercase tracking-[0.25em] text-foreground-muted hover:text-foreground transition-colors duration-200"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </Container>
      </Section>

    </main>
  )
}
