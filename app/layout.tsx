import type { Metadata } from "next"
import { Inter, DM_Sans, Playfair_Display } from "next/font/google"
import { StoreShell } from "@/components/layout/StoreShell"
import "@/styles/globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
})

// Logo font — Playfair Display: editorial serif dùng bởi các thương hiệu cao cấp
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-logo",
  weight: ["700", "800", "900"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "CHIN — Minimal Fashion",
  description: "Premium minimal fashion for those who move with intention.",
  openGraph: {
    title: "CHIN — Minimal Fashion",
    description: "Premium minimal fashion for those who move with intention.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className={`${inter.variable} ${dmSans.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body>
        <StoreShell>{children}</StoreShell>
      </body>
    </html>
  )
}
