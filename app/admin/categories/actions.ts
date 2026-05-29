"use server"

import { revalidatePath } from "next/cache"
import { renameCategory } from "@/services/categories"

export async function renameCategoryAction(from: string, to: string) {
  const slug = to.trim().toLowerCase().replace(/\s+/g, "-")
  if (!slug || slug === from) return { error: "Tên danh mục không hợp lệ." }
  try {
    await renameCategory(from, slug)
  } catch (e) {
    return { error: (e as Error).message }
  }
  revalidatePath("/admin/categories")
  revalidatePath("/admin/products")
  revalidatePath("/shop")
  return { success: true, newSlug: slug }
}
