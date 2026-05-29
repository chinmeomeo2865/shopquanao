import { getCategories } from "@/services/categories"
import { CategoriesClient } from "./CategoriesClient"

export default async function CategoriesPage() {
  const categories = await getCategories()
  const totalProducts = categories.reduce((s, c) => s + c.productCount, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-light tracking-tight">Danh mục</h1>
        <p className="text-sm text-foreground-muted mt-1">
          {categories.length} danh mục · {totalProducts} sản phẩm
        </p>
      </div>
      <CategoriesClient categories={categories} />
    </div>
  )
}
