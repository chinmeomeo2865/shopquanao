import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { getProducts } from "@/services/products"
import type { Product } from "@/types"

const CREAM  = "#F7F3EF"
const CREAM2 = "#EDE9E4"
const BORDER = "#DDD8D2"
const INK    = "#1A1814"
const MUTED  = "#9A9490"

function fmtPrice(p: Product) {
  const n = p.discount_price ?? p.price
  return new Intl.NumberFormat("vi-VN", {
    style: "currency", currency: "VND", maximumFractionDigits: 0,
  }).format(n)
}

function SmallButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-block border border-[#1A1814] px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#1A1814] transition-colors duration-200 hover:bg-[#1A1814] hover:text-[#F7F3EF]"
    >
      {children}
    </Link>
  )
}

export default async function HomePage() {
  const [newArrivals, featured] = await Promise.all([
    getProducts({ sort: "newest", limit: 3 }),
    getProducts({ featured: true, limit: 4 }),
  ])

  return (
    <main style={{ background: CREAM, minHeight: "100vh" }}>

      {/* ─── 1. HERO SPLIT ─── */}
      <section
        className="grid border-b"
        style={{
          gridTemplateColumns: "38% 1fr",
          borderColor: BORDER,
        }}
      >
        {/* Left — text */}
        <div
          className="flex flex-col justify-end gap-5 p-10 md:p-14 border-r"
          style={{ borderColor: BORDER, background: CREAM }}
        >
          <p className="text-[10px] uppercase tracking-[0.28em]" style={{ color: MUTED }}>
            A / W 2025
          </p>
          <h1
            className="font-light leading-[1.1]"
            style={{ fontSize: "clamp(28px, 3vw, 44px)", color: INK }}
          >
            Dressed in<br />Nothing Extra
          </h1>
          <SmallButton href="/shop">Shop Collection</SmallButton>
        </div>

        {/* Right — editorial image */}
        <div className="relative" style={{ minHeight: "clamp(480px, 65vh, 720px)" }}>
          <Image
            src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1600&q=90&auto=format&fit=crop"
            alt="CHIN A/W 2025"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* ─── 2. NEW IN ─── */}
      <section
        className="grid border-b"
        style={{ gridTemplateColumns: "200px 1fr", borderColor: BORDER }}
      >
        {/* Left label */}
        <div
          className="flex flex-col justify-between p-8 border-r"
          style={{ borderColor: BORDER, background: CREAM }}
        >
          <p className="text-sm font-light" style={{ color: INK }}>New In</p>
          <SmallButton href="/shop?sort=newest">Shop New In →</SmallButton>
        </div>

        {/* Right — 3 products */}
        <div className="grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          {newArrivals.map((p) => (
            <Link
              key={p.id}
              href={`/shop/${p.slug}`}
              className="group block border-r last:border-r-0"
              style={{ borderColor: BORDER }}
            >
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: "3/4", background: CREAM2 }}
              >
                <Image
                  src={p.images[0]}
                  alt={p.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-3 pb-5">
                <p className="text-[10px] uppercase tracking-[0.14em] mb-0.5" style={{ color: MUTED }}>
                  {p.brand ?? "CHIN"}
                </p>
                <p className="text-[11px] leading-snug" style={{ color: INK }}>{p.name}</p>
                <p className="text-[11px] mt-1" style={{ color: MUTED }}>{fmtPrice(p)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── 3. EDITORIAL 2-COL ─── */}
      <section
        className="grid border-b"
        style={{ gridTemplateColumns: "1fr 1fr", borderColor: BORDER }}
      >
        {[
          {
            img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=1000&q=85&auto=format&fit=crop",
            label: "Outer Wear",
            href: "/shop?category=outerwear",
          },
          {
            img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1000&q=85&auto=format&fit=crop",
            label: "Knitwear",
            href: "/shop?category=knitwear",
          },
        ].map((item, i) => (
          <Link
            key={item.label}
            href={item.href}
            className="group block border-r last:border-r-0"
            style={{ borderColor: BORDER }}
          >
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: "1/1" }}
            >
              <Image
                src={item.img}
                alt={item.label}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4">
              <p className="text-[11px]" style={{ color: INK }}>{item.label}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* ─── 4. MIXED 3-COL ─── */}
      <section
        className="grid border-b"
        style={{ gridTemplateColumns: "repeat(3, 1fr)", borderColor: BORDER }}
      >
        {/* Col 1 — editorial */}
        <Link
          href="/shop"
          className="group block border-r"
          style={{ borderColor: BORDER }}
        >
          <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
            <Image
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=85&auto=format&fit=crop"
              alt="Shop All"
              fill
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div className="p-4 flex items-center gap-4">
            <span className="text-[10px] uppercase tracking-[0.18em]" style={{ color: INK }}>Shop All</span>
            <span className="text-[10px] uppercase tracking-[0.18em]" style={{ color: MUTED }}>View All</span>
          </div>
        </Link>

        {/* Col 2 & 3 — featured products */}
        {featured.slice(0, 2).map((p, i) => (
          <Link
            key={p.id}
            href={`/shop/${p.slug}`}
            className="group block border-r last:border-r-0"
            style={{ borderColor: BORDER }}
          >
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: "3/4", background: CREAM2 }}
            >
              <Image
                src={p.images[0]}
                alt={p.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
            <div className="p-3 pb-5">
              <p className="text-[11px] leading-snug" style={{ color: INK }}>{p.name}</p>
              <p className="text-[11px] mt-0.5" style={{ color: MUTED }}>{fmtPrice(p)}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* ─── 5. CARE GUIDE ─── */}
      <section
        className="grid border-b"
        style={{ gridTemplateColumns: "220px 1fr", borderColor: BORDER }}
      >
        {/* Left sidebar */}
        <div
          className="flex flex-col justify-between p-8 border-r"
          style={{ borderColor: BORDER }}
        >
          <div>
            <p className="text-sm font-light mb-4" style={{ color: INK }}>Care Guide</p>
            <p className="text-[11px] leading-relaxed" style={{ color: MUTED }}>
              Hướng dẫn chăm sóc quần áo từ chất liệu cao cấp như len, alpaca và cashmere để giữ độ bền lâu dài.
            </p>
          </div>
          <SmallButton href="/faq#size-guide">Read More</SmallButton>
        </div>

        {/* Right — 3 care images */}
        <div className="grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          {[
            {
              img: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80&auto=format&fit=crop",
              title: "Cách giặt quần len",
              desc: "Mẹo giặt và bảo quản quần len chất lượng cao",
            },
            {
              img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80&auto=format&fit=crop",
              title: "Cách giặt áo sơ mi",
              desc: "Bảo quản áo sơ mi cotton và len đúng cách",
            },
            {
              img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80&auto=format&fit=crop",
              title: "Bảo quản áo khoác",
              desc: "Cách bảo quản áo khoác alpaca đúng tiêu chuẩn",
            },
          ].map((item) => (
            <div key={item.title} className="border-l" style={{ borderColor: BORDER }}>
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: "1/1", background: CREAM2 }}
              >
                <Image src={item.img} alt={item.title} fill className="object-cover" />
              </div>
              <div className="p-3 pb-5">
                <p className="text-[11px] leading-snug" style={{ color: INK }}>{item.title}</p>
                <p className="text-[10px] mt-1 leading-relaxed" style={{ color: MUTED }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 6. SUSTAINABILITY ─── */}
      <section
        className="grid border-b"
        style={{ gridTemplateColumns: "1fr 1fr", borderColor: BORDER }}
      >
        {/* Left image */}
        <div className="relative border-r" style={{ aspectRatio: "16/10", borderColor: BORDER }}>
          <Image
            src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&q=85&auto=format&fit=crop"
            alt="Sustainability"
            fill
            className="object-cover"
          />
        </div>

        {/* Right text */}
        <div
          className="flex flex-col justify-center p-12 md:p-16"
          style={{ background: CREAM2 }}
        >
          <p className="text-[10px] uppercase tracking-[0.28em] mb-4" style={{ color: MUTED }}>
            Our Commitment
          </p>
          <h2 className="text-xl font-light mb-5 leading-snug" style={{ color: INK }}>
            Sustainability
          </h2>
          <p className="text-[12px] leading-relaxed mb-8 max-w-xs" style={{ color: MUTED }}>
            Chúng tôi không ngừng theo đuổi sự bền vững trong thời trang, đồng thời chú trọng đến môi trường và quyền con người trong từng sản phẩm.
          </p>
          <SmallButton href="/about#sustainability">Read More</SmallButton>
        </div>
      </section>

      {/* ─── 7. BEST SELLERS STRIP ─── */}
      <section
        className="grid border-b"
        style={{ gridTemplateColumns: "200px 1fr", borderColor: BORDER }}
      >
        <div
          className="flex flex-col justify-between p-8 border-r"
          style={{ borderColor: BORDER }}
        >
          <p className="text-sm font-light" style={{ color: INK }}>Best Sellers</p>
          <SmallButton href="/shop">Shop All →</SmallButton>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {featured.map((p) => (
            <Link
              key={p.id}
              href={`/shop/${p.slug}`}
              className="group block border-r last:border-r-0"
              style={{ borderColor: BORDER }}
            >
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: "3/4", background: CREAM2 }}
              >
                <Image
                  src={p.images[0]}
                  alt={p.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-3 pb-5">
                <p className="text-[10px] uppercase tracking-[0.12em] mb-0.5" style={{ color: MUTED }}>
                  {p.brand ?? "CHIN"}
                </p>
                <p className="text-[11px] leading-snug" style={{ color: INK }}>{p.name}</p>
                <p className="text-[11px] mt-1" style={{ color: MUTED }}>{fmtPrice(p)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </main>
  )
}
