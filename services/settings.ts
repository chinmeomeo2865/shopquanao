/*
  Yêu cầu chạy SQL này trong Supabase Dashboard → SQL Editor một lần duy nhất:

  CREATE TABLE IF NOT EXISTS store_settings (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL DEFAULT ''
  );
*/

export const SETTINGS_DEFAULTS: Record<string, string> = {
  store_name:         "CHIN",
  store_tagline:      "Premium Fashion for the Modern Generation",
  store_phone:        "",
  store_email:        "",
  store_address:      "",
  store_city:         "",
  social_instagram:   "",
  social_facebook:    "",
  social_tiktok:      "",
  footer_note:        "© 2025 CHIN. All rights reserved.",
  free_shipping_from: "500000",
  standard_shipping:  "35000",
  express_shipping:   "75000",
}

export type SettingsKey = keyof typeof SETTINGS_DEFAULTS

export async function getSettings(): Promise<Record<string, string>> {
  try {
    const { createAdminClient } = await import("@/lib/supabase-admin")
    const supabase = createAdminClient()
    const { data, error } = await supabase.from("store_settings").select("key, value")
    if (error) return { ...SETTINGS_DEFAULTS }
    const saved = Object.fromEntries((data ?? []).map((r: { key: string; value: string }) => [r.key, r.value]))
    return { ...SETTINGS_DEFAULTS, ...saved }
  } catch {
    return { ...SETTINGS_DEFAULTS }
  }
}

export async function saveSettings(updates: Record<string, string>): Promise<void> {
  const { createAdminClient } = await import("@/lib/supabase-admin")
  const supabase = createAdminClient()
  const rows = Object.entries(updates).map(([key, value]) => ({ key, value }))
  const { error } = await supabase.from("store_settings").upsert(rows, { onConflict: "key" })
  if (error) throw new Error(error.message)
}
