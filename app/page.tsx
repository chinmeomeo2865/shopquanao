import { HeroSection, type HeroSlide } from "@/components/layout/HeroSection"
import { MarqueeBand } from "@/components/motion/Marquee"
import { Section } from "@/components/layout/Section"
import { SectionHeader } from "@/components/layout/Section"
import { Container } from "@/components/layout/Container"
import { EditorialSplit, EditorialTrio, type TrioItem } from "@/components/layout/Grid"
import { FadeIn } from "@/components/motion/FadeIn"
import { ProductGrid } from "@/components/product/ProductCard"
import { getProducts } from "@/services/products"

const heroSlides: HeroSlide[] = [
  {
    id: "ss25-main",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2000&q=90&auto=format&fit=crop",
    eyebrow: "New Collection — SS 2025",
    headline: "Dressed in\nNothing Extra",
    cta: { label: "Shop Collection", href: "/shop" },
    tone: "light",
    imagePosition: "center top",
  },
  {
    id: "essentials",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=2000&q=90&auto=format&fit=crop",
    eyebrow: "The Essentials Edit",
    headline: "Less is\nEverything",
    cta: { label: "Explore Now", href: "/shop" },
    tone: "light",
    imagePosition: "center 30%",
  },
  {
    id: "bestsellers",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=2000&q=90&auto=format&fit=crop",
    eyebrow: "Best Sellers",
    headline: "Shape\nof Now",
    cta: { label: "View All", href: "/shop" },
    tone: "light",
    imagePosition: "center 20%",
  },
]

const categories: TrioItem[] = [
  {
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=85&auto=format&fit=crop",
    label: "Tops & Shirts",
    href: "/shop?category=tops",
    imageObjectPosition: "center top",
  },
  {
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=85&auto=format&fit=crop",
    label: "Pants & Trousers",
    href: "/shop?category=pants",
    imageObjectPosition: "center",
  },
  {
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=85&auto=format&fit=crop",
    label: "Outerwear",
    href: "/shop?category=outerwear",
    imageObjectPosition: "center top",
  },
]

export default async function HomePage() {
  const [newArrivals, bestSellers] = await Promise.all([
    getProducts({ sort: "newest", limit: 4 }),
    getProducts({ featured: true, limit: 4 }),
  ])

  return (
    <main>

      {/* ---- Hero ---- */}
      <HeroSection slides={heroSlides} interval={7000} />

      {/* ---- Promo band ---- */}
      <MarqueeBand
        items={[
          "Free Shipping Over ₫500K",
          "New Drop Every Friday",
          "SS 2025 Now Live",
          "Free Returns Within 30 Days",
        ]}
        separator="✦"
        speed={32}
      />

      {/* ---- New Arrivals ---- */}
      <Section size="md">
        <Container>
          <FadeIn>
            <SectionHeader
              eyebrow="Just Landed"
              heading="New Arrivals"
              align="split"
              cta={
                <a href="/shop?sort=newest"
                   className="text-[10px] uppercase tracking-[0.22em] text-foreground-muted hover:text-foreground transition-colors duration-200">
                  View All →
                </a>
              }
            />
          </FadeIn>
          <ProductGrid products={newArrivals} priority={4} />
        </Container>
      </Section>

      {/* ---- Editorial split — campaign ---- */}
      <Section size="xs" bg="subtle">
        <EditorialSplit
          image="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1400&q=90&auto=format&fit=crop"
          imageObjectPosition="center top"
          eyebrow="SS 2025 Campaign"
          heading={"The Shape\nof Stillness"}
          body="Designed for those who find freedom in simplicity. Clean lines, natural fabrics, intentional silhouettes."
          cta={{ label: "Explore Collection", href: "/shop" }}
          ratio="wide-image"
          headingSize="lg"
        />
      </Section>

      {/* ---- Shop by Category ---- */}
      <Section size="md">
        <Container>
          <FadeIn>
            <SectionHeader
              eyebrow="Browse"
              heading="Shop by Category"
              align="center"
              spacing="md"
            />
          </FadeIn>
          <EditorialTrio items={categories} imageAspect="portrait" />
        </Container>
      </Section>

      {/* ---- Best Sellers ---- */}
      <Section size="md" bg="subtle">
        <Container>
          <FadeIn>
            <SectionHeader
              eyebrow="Fan Favourites"
              heading="Best Sellers"
              align="split"
              cta={
                <a href="/shop"
                   className="text-[10px] uppercase tracking-[0.22em] text-foreground-muted hover:text-foreground transition-colors duration-200">
                  Shop All →
                </a>
              }
            />
          </FadeIn>
          <ProductGrid products={bestSellers} columns={4} />
        </Container>
      </Section>

      {/* ---- Second marquee ---- */}
      <MarqueeBand
        items={["Minimal", "Premium", "Intentional", "Gen Z", "Seoul", "Tokyo", "Saigon"]}
        separator="—"
        speed={20}
        tone="inverse"
      />

    </main>
  )
}
