"use server"

import { revalidatePath } from "next/cache"
import { setUserRole, findUserByEmail } from "@/services/users"

export async function changeRoleAction(userId: string, role: "user" | "admin" | "shipper") {
  await setUserRole(userId, role)
  revalidatePath("/admin/staff")
}

export async function promoteByEmailAction(email: string, role: "admin" | "shipper") {
  const user = await findUserByEmail(email)
  if (!user) return { error: "Không tìm thấy tài khoản với email này." }
  if (user.role === role) return { error: "Tài khoản đã có role này rồi." }
  await setUserRole(user.id, role)
  revalidatePath("/admin/staff")
  return { success: true, name: user.name || user.email }
}
