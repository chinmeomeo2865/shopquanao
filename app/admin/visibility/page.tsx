import { getProducts } from "@/services/products"
import { VisibilityClient } from "./VisibilityClient"

export default async function VisibilityPage() {
  const products = await getProducts()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-light tracking-tight">Trạng thái hiển thị</h1>
        <p className="text-sm text-foreground-muted mt-1">
          Quản lý featured và ẩn/hiện sản phẩm trên storefront
        </p>
      </div>
      <VisibilityClient products={products} />
    </div>
  )
}
