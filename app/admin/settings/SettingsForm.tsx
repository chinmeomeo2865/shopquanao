"use client"

import { useActionState } from "react"
import { saveSettingsAction } from "./actions"

function Field({
  label, name, value, type = "text", placeholder,
}: {
  label: string; name: string; value: string; type?: string; placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">{label}</label>
      <input
        name={name}
        type={type}
        defaultValue={value}
        placeholder={placeholder}
        className="border-b border-border py-2.5 text-sm bg-transparent focus:outline-none focus:border-foreground transition-colors placeholder:text-foreground-subtle"
      />
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-5">
      <h2 className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle border-b border-border pb-3">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">{children}</div>
    </div>
  )
}

interface Props {
  settings: Record<string, string>
  tableExists: boolean
}

export function SettingsForm({ settings, tableExists }: Props) {
  const [state, action, pending] = useActionState(saveSettingsAction, null)

  return (
    <div className="space-y-8 max-w-2xl">
      {!tableExists && (
        <div className="border border-border p-5 bg-surface space-y-3">
          <p className="text-[10px] uppercase tracking-widest text-foreground-subtle">Cần setup một lần</p>
          <p className="text-xs text-foreground-muted">
            Chạy SQL sau trong Supabase Dashboard → SQL Editor để bật tính năng lưu thông tin:
          </p>
          <pre className="text-[11px] bg-background border border-border p-3 overflow-x-auto text-foreground-muted font-mono leading-relaxed">
{`CREATE TABLE IF NOT EXISTS store_settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
);`}
          </pre>
        </div>
      )}

      <form action={action} className="space-y-8">
        <Section title="Thông tin cửa hàng">
          <Field label="Tên thương hiệu"  name="store_name"     value={settings.store_name} />
          <Field label="Tagline"           name="store_tagline"  value={settings.store_tagline} placeholder="Slogan ngắn gọn" />
          <Field label="Email liên hệ"    name="store_email"    value={settings.store_email}    type="email" placeholder="hello@chin.vn" />
          <Field label="Số điện thoại"    name="store_phone"    value={settings.store_phone}    placeholder="0900 000 000" />
          <div className="sm:col-span-2">
            <Field label="Địa chỉ"        name="store_address"  value={settings.store_address}  placeholder="123 Đường ABC, Quận 1" />
          </div>
          <Field label="Thành phố"        name="store_city"     value={settings.store_city}     placeholder="Hồ Chí Minh" />
        </Section>

        <Section title="Mạng xã hội">
          <Field label="Instagram"  name="social_instagram"  value={settings.social_instagram}  placeholder="https://instagram.com/chin" />
          <Field label="Facebook"   name="social_facebook"   value={settings.social_facebook}   placeholder="https://facebook.com/chin" />
          <Field label="TikTok"     name="social_tiktok"     value={settings.social_tiktok}     placeholder="https://tiktok.com/@chin" />
        </Section>

        <Section title="Vận chuyển">
          <Field label="Freeship từ (₫)"        name="free_shipping_from"  value={settings.free_shipping_from}  type="number" placeholder="500000" />
          <Field label="Phí tiêu chuẩn (₫)"     name="standard_shipping"   value={settings.standard_shipping}   type="number" placeholder="35000" />
          <Field label="Phí nhanh (₫)"          name="express_shipping"    value={settings.express_shipping}    type="number" placeholder="75000" />
        </Section>

        <Section title="Footer">
          <div className="sm:col-span-2">
            <Field label="Ghi chú footer"  name="footer_note"  value={settings.footer_note}  placeholder="© 2025 CHIN. All rights reserved." />
          </div>
        </Section>

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={pending}
            className="h-10 px-8 bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors disabled:opacity-60"
          >
            {pending ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
          {state?.success && (
            <p className="text-xs text-foreground-muted">Đã lưu ✓</p>
          )}
          {state?.error && (
            <p className="text-xs text-red-500">{state.error}</p>
          )}
        </div>
      </form>
    </div>
  )
}
