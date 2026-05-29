import { getSettings } from "@/services/settings"
import { SettingsForm } from "./SettingsForm"

export default async function SettingsPage() {
  let settings = {}
  let tableExists = true

  try {
    settings = await getSettings()
  } catch {
    tableExists = false
    const { SETTINGS_DEFAULTS } = await import("@/services/settings")
    settings = { ...SETTINGS_DEFAULTS }
  }

  // Detect if table exists by checking if getSettings returned all defaults
  // (a more robust check would be to query system tables, but this is sufficient)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-light tracking-tight">Thông tin cửa hàng</h1>
        <p className="text-sm text-foreground-muted mt-1">Quản lý thông tin liên hệ, vận chuyển và mạng xã hội</p>
      </div>
      <SettingsForm settings={settings as Record<string, string>} tableExists={tableExists} />
    </div>
  )
}
