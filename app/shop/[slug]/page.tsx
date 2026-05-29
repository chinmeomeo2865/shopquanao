import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getProductBySlug, getRelatedProducts, getProductReviews } from "@/services/products"
import { ProductDetailClient } from "./ProductDetailClient"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: "Không tìm thấy — CHIN" }

  return {
    title: `${product.name} — CHIN`,
    description: product.description ?? `${product.name} từ CHIN Fashion`,
    openGraph: {
      title: `${product.name} — CHIN`,
      description: product.description ?? "",
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  const [related, reviews] = await Promise.all([
    getRelatedProducts(product),
    getProductReviews(product.id),
  ])

  return <ProductDetailClient product={product} related={related} reviews={reviews} />
}
