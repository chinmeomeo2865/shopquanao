import { createServerSupabaseClient } from "@/lib/supabase-server"
import { getAllStaff } from "@/services/users"
import { StaffClient } from "./StaffClient"

export default async function StaffPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const staff = await getAllStaff()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-light tracking-tight">Tài khoản nội bộ</h1>
        <p className="text-sm text-foreground-muted mt-1">Quản lý quyền truy cập admin và shipper</p>
      </div>

      <StaffClient staff={staff} currentUserId={user?.id} />
    </div>
  )
}
