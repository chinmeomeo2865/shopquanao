"use client"

import Link from "next/link"
import { Instagram, Youtube } from "lucide-react"
import { NewsletterInput } from "@/components/ui/input"
import { cn } from "@/utils/cn"

const FOOTER_LINKS = {
  shop: {
    title: "Shop",
    links: [
      { label: "New In",     href: "/shop?sort=newest" },
      { label: "T-Shirts",   href: "/shop?category=t-shirts" },
      { label: "Knitwear",   href: "/shop?category=knitwear" },
      { label: "Pants",      href: "/shop?category=pants" },
      { label: "Shirts",     href: "/shop?category=shirts" },
      { label: "Outerwear",  href: "/shop?category=outerwear" },
      { label: "Sale",       href: "/shop?sale=true" },
    ],
  },
  info: {
    title: "Info",
    links: [
      { label: "About Us",       href: "/about" },
      { label: "Sustainability", href: "/about#sustainability" },
      { label: "Press",          href: "/about#press" },
    ],
  },
  help: {
    title: "Help",
    links: [
      { label: "FAQ",        href: "/faq" },
      { label: "Shipping",   href: "/shipping" },
      { label: "Returns",    href: "/returns" },
      { label: "Size Guide", href: "/faq#size-guide" },
      { label: "Contact",    href: "/faq#contact" },
    ],
  },
} as const

interface FooterProps {
  className?: string
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn("border-t border-border bg-background", className)}>

      {/* ---- Main grid ---- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20">

        {/* Newsletter — centered */}
        <div className="flex flex-col items-center text-center gap-4 pb-14 md:pb-16 border-b border-border">
          <p className="text-2xs uppercase tracking-[0.3em] text-foreground-subtle">Stay in touch</p>
          <p className="text-xs text-foreground-subtle">New drops, exclusive offers. No spam.</p>
          <div className="w-full max-w-sm">
            <NewsletterInput
              placeholder="Your email address"
              buttonLabel="→"
              onSubmit={(email) => {
                console.log("Newsletter signup:", email)
              }}
            />
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 py-14 md:py-16">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-6">
            <Link
              href="/"
              className="font-logo text-3xl font-black tracking-tight italic leading-none hover:opacity-70 transition-opacity duration-200 w-fit"
            >
              CHIN
            </Link>
            <p className="text-sm text-foreground-muted leading-relaxed max-w-[220px]">
              Minimal fashion for those who move through the world with intention.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="text-foreground-subtle hover:text-foreground transition-colors duration-200">
                <Instagram strokeWidth={1.5} className="w-4 h-4" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok"
                className="text-foreground-subtle hover:text-foreground transition-colors duration-200">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                className="text-foreground-subtle hover:text-foreground transition-colors duration-200">
                <Youtube strokeWidth={1.5} className="w-4 h-4" />
              </a>
            </div>
          </div>

          <FooterLinkGroup group={FOOTER_LINKS.shop} />
          <FooterLinkGroup group={FOOTER_LINKS.info} />
          <FooterLinkGroup group={FOOTER_LINKS.help} />

        </div>
      </div>

      {/* ---- Bottom bar ---- */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-foreground-subtle">
            © {new Date().getFullYear()} CHIN. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="text-xs text-foreground-subtle hover:text-foreground transition-colors duration-200"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-foreground-subtle hover:text-foreground transition-colors duration-200"
            >
              Terms
            </Link>
            {/* Payment icons placeholder */}
            <div className="flex items-center gap-1.5">
              <PaymentIcon label="Visa" />
              <PaymentIcon label="MC" />
              <PaymentIcon label="Stripe" />
            </div>
          </div>
        </div>
      </div>

    </footer>
  )
}

/* ---- Link group sub-component ---- */
function FooterLinkGroup({
  group,
}: {
  group: { title: string; links: readonly { label: string; href: string }[] }
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-2xs uppercase tracking-widest font-medium">{group.title}</p>
      <ul className="flex flex-col gap-2.5">
        {group.links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-foreground-muted hover:text-foreground transition-colors duration-200"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---- Payment icon pill ---- */
function PaymentIcon({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center justify-center border border-border px-2 py-0.5 text-[9px] text-foreground-subtle tracking-wider">
      {label}
    </span>
  )
}
