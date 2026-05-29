import { getProducts } from "@/services/products"
import { PromotionsClient } from "./PromotionsClient"

export default async function PromotionsPage() {
  const products = await getProducts()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-light tracking-tight">Khuyến mãi</h1>
        <p className="text-sm text-foreground-muted mt-1">Quản lý giá sale và áp dụng discount theo danh mục</p>
      </div>
      <PromotionsClient products={products} />
    </div>
  )
}
