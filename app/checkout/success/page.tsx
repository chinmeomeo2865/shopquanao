import Link from "next/link"
import { Check } from "lucide-react"

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-5">
      <div className="text-center max-w-sm space-y-5">
        <div className="w-14 h-14 rounded-full bg-foreground flex items-center justify-center mx-auto">
          <Check strokeWidth={2} className="w-7 h-7 text-background" />
        </div>
        <div>
          <h1 className="text-2xl font-light tracking-tight">Đặt hàng thành công!</h1>
          <p className="text-sm text-foreground-muted mt-2 leading-relaxed">
            Cảm ơn bạn đã mua sắm tại CHIN. Chúng tôi sẽ gửi email xác nhận đơn hàng trong vài phút.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Link href="/dashboard/orders"
            className="h-11 flex items-center justify-center bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors">
            Xem đơn hàng
          </Link>
          <Link href="/shop"
            className="h-11 flex items-center justify-center border border-border text-[10px] uppercase tracking-widest hover:bg-surface transition-colors">
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    </div>
  )
}
