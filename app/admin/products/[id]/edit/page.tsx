import { notFound } from "next/navigation"
import { ProductForm } from "@/components/admin/ProductForm"
import { getProductById } from "@/services/products"
import { updateProductAction } from "../../actions"

export const metadata = { title: "Chỉnh sửa sản phẩm — Admin CHIN" }

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProductById(id)
  if (!product) notFound()

  const boundAction = updateProductAction.bind(null, id)
  return <ProductForm mode="edit" product={product} action={boundAction} />
}
