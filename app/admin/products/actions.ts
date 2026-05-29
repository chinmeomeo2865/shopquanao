"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { createAdminClient } from "@/lib/supabase-admin"
import { createProduct, updateProduct } from "@/services/products"

export async function deleteProductAction(id: string) {
  const supabase = createAdminClient()
  const { error } = await supabase.from("products").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/admin/products")
}

function parseFormData(formData: FormData) {
  const str = (key: string) => formData.get(key) as string ?? ""
  const num = (key: string) => Number(formData.get(key) ?? 0)
  const arr = (key: string) =>
    str(key).split(",").map(s => s.trim()).filter(Boolean)

  return {
    name:           str("name"),
    slug:           str("slug"),
    description:    str("description") || undefined,
    price:          num("price"),
    discount_price: str("discount_price") ? num("discount_price") : undefined,
    category:       str("category"),
    images:         arr("images"),
    sizes:          arr("sizes"),
    colors:         arr("colors"),
    stock:          num("stock"),
    brand:          str("brand") || undefined,
    gender:         (str("gender") || undefined) as "male" | "female" | "unisex" | undefined,
    featured:       formData.get("featured") === "on",
  }
}

export async function createProductAction(_: unknown, formData: FormData) {
  try {
    await createProduct(parseFormData(formData))
  } catch (e) {
    return { error: (e as Error).message }
  }
  revalidatePath("/admin/products")
  revalidatePath("/shop")
  redirect("/admin/products")
}

export async function updateProductAction(id: string, _: unknown, formData: FormData) {
  try {
    await updateProduct(id, parseFormData(formData))
  } catch (e) {
    return { error: (e as Error).message }
  }
  revalidatePath("/admin/products")
  revalidatePath("/shop")
  redirect("/admin/products")
}
