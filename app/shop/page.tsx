import type { Metadata } from "next"
import { Suspense } from "react"
import { getProducts } from "@/services/products"
import { ShopContent } from "./ShopContent"
import { Container } from "@/components/layout/Container"
import { ProductGridSkeleton } from "@/components/product/ProductCard"

interface Props {
  searchParams: Promise<{ category?: string; [key: string]: string | undefined }>
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const category = params.category

  const title = category
    ? `${category.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())} — CHIN`
    : "Shop — CHIN"

  return {
    title,
    description: "Thời trang cao cấp, hiện đại dành cho Gen Z.",
  }
}

export default async function ShopPage({ searchParams }: Props) {
  const params = await searchParams
  const products = await getProducts()

  const title = params.category
    ? params.category.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())
    : "Shop"

  return (
    <main className="min-h-screen">
      <Suspense fallback={
        <Container>
          <div className="pt-6 pb-10 md:pb-14">
            <h1 className="text-2xl font-light tracking-tight mb-6">{title}</h1>
            <ProductGridSkeleton count={9} columns={3} />
          </div>
        </Container>
      }>
        <ShopContent products={products} title={title} />
      </Suspense>
    </main>
  )
}
