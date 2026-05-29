"use server"

import { revalidatePath } from "next/cache"
import { saveSettings } from "@/services/settings"

export async function saveSettingsAction(_: unknown, formData: FormData) {
  const updates: Record<string, string> = {}
  formData.forEach((val, key) => { updates[key] = val as string })
  try {
    await saveSettings(updates)
  } catch (e) {
    return { error: (e as Error).message }
  }
  revalidatePath("/admin/settings")
  return { success: true }
}
