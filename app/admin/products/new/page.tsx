import { ProductForm } from "@/components/admin/ProductForm"
import { createProductAction } from "../actions"

export const metadata = { title: "Thêm sản phẩm — Admin CHIN" }

export default function NewProductPage() {
  return <ProductForm mode="create" action={createProductAction} />
}
