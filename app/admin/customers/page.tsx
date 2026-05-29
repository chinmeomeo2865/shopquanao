import { getAllCustomers } from "@/services/users"
import { CustomersClient } from "./CustomersClient"

export default async function CustomersPage() {
  const customers = await getAllCustomers()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-light tracking-tight">Khách hàng</h1>
        <p className="text-sm text-foreground-muted mt-1">
          {customers.length} tài khoản đã đăng ký
        </p>
      </div>
      <CustomersClient customers={customers} />
    </div>
  )
}
