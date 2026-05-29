import { createServerSupabaseClient } from "@/lib/supabase-server"
import { ProfileForm, PasswordForm } from "./ProfileForm"

export default async function ProfilePage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = user
    ? await supabase.from("users").select("name, avatar").eq("id", user.id).single()
    : { data: null }

  return (
    <div className="space-y-10">
      <div className="space-y-6">
        <h2 className="text-base font-light tracking-tight text-foreground-muted">Thông tin tài khoản</h2>
        <ProfileForm
          defaultName={profile?.name ?? user?.user_metadata?.full_name ?? ""}
          email={user?.email ?? ""}
          userId={user?.id ?? ""}
        />
      </div>

      <div className="border-t border-border pt-8 space-y-6">
        <h2 className="text-base font-light tracking-tight text-foreground-muted">Đổi mật khẩu</h2>
        <PasswordForm email={user?.email ?? ""} />
      </div>
    </div>
  )
}
