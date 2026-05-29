import type { Metadata } from "next"
import Link from "next/link"
import { Container } from "@/components/layout/Container"

export const metadata: Metadata = {
  title: "Shipping — CHIN",
  description: "Thông tin vận chuyển, thời gian giao hàng và phí ship toàn quốc.",
}

const SHIPPING_METHODS = [
  {
    name: "Tiêu chuẩn",
    time: "3–5 ngày làm việc",
    price: "35.000 ₫",
    note: "Áp dụng toàn quốc. Miễn phí cho đơn từ 500.000 ₫.",
  },
  {
    name: "Nhanh",
    time: "1–2 ngày làm việc",
    price: "75.000 ₫",
    note: "Giao nội thành Hà Nội và TP.HCM trong ngày nếu đặt trước 11:00.",
  },
]

const REGIONS = [
  { region: "Hà Nội, TP.HCM",        standard: "1–2 ngày", express: "Trong ngày" },
  { region: "Các thành phố lớn",      standard: "2–3 ngày", express: "1–2 ngày" },
  { region: "Tỉnh / vùng xa",         standard: "3–5 ngày", express: "2–3 ngày" },
  { region: "Hải đảo, vùng sâu",     standard: "5–7 ngày", express: "3–5 ngày" },
]

export default function ShippingPage() {
  return (
    <main className="min-h-screen">

      {/* Header */}
      <div className="border-b border-border">
        <Container>
          <div className="py-16 md:py-24 max-w-xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-4">Vận chuyển</p>
            <h1 className="text-3xl md:text-5xl font-light tracking-tight mb-6">
              Giao hàng<br />toàn quốc.
            </h1>
            <p className="text-sm text-foreground-muted leading-[1.80]">
              Chúng tôi hợp tác với GHTK và GHN để đảm bảo hàng tới tay bạn nhanh nhất có thể.
              Miễn phí vận chuyển cho đơn từ 500.000 ₫.
            </p>
          </div>
        </Container>
      </div>

      {/* Shipping methods */}
      <div className="border-b border-border">
        <Container>
          <div className="py-16 md:py-24">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-10">Phương thức giao hàng</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SHIPPING_METHODS.map(m => (
                <div key={m.name} className="border border-border p-8 flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-lg font-light">{m.name}</p>
                    <p className="text-lg font-light tabular-nums shrink-0">{m.price}</p>
                  </div>
                  <p className="text-sm text-foreground-muted">{m.time}</p>
                  <p className="text-xs text-foreground-subtle leading-relaxed border-t border-border pt-4">{m.note}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Delivery times by region */}
      <div className="border-b border-border">
        <Container>
          <div className="py-16 md:py-24">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-10">Thời gian giao theo khu vực</p>
            <div className="border border-border overflow-x-auto">
              <div className="grid grid-cols-3 gap-4 px-6 py-3.5 text-[9px] uppercase tracking-widest text-foreground-subtle bg-surface min-w-[480px]">
                <span>Khu vực</span>
                <span>Tiêu chuẩn</span>
                <span>Nhanh</span>
              </div>
              {REGIONS.map((r, i) => (
                <div
                  key={r.region}
                  className={`grid grid-cols-3 gap-4 px-6 py-4 text-sm min-w-[480px] ${i < REGIONS.length - 1 ? "border-t border-border" : ""}`}
                >
                  <span className="text-foreground">{r.region}</span>
                  <span className="text-foreground-muted tabular-nums">{r.standard}</span>
                  <span className="text-foreground-muted tabular-nums">{r.express}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-foreground-subtle mt-4">
              * Thời gian tính theo ngày làm việc (không tính thứ 7, chủ nhật và ngày lễ).
            </p>
          </div>
        </Container>
      </div>

      {/* Process */}
      <div className="border-b border-border">
        <Container>
          <div className="py-16 md:py-24 max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-10">Quy trình đóng gói & xử lý</p>
            <div className="space-y-0 divide-y divide-border">
              {[
                { step: "01", title: "Xác nhận đơn",      body: "Sau khi đặt hàng, bạn nhận email xác nhận trong vòng vài phút." },
                { step: "02", title: "Xử lý & đóng gói",  body: "Đơn hàng được xử lý và đóng gói trong 1–2 ngày làm việc. Hàng được kiểm tra kỹ trước khi bàn giao shipper." },
                { step: "03", title: "Bàn giao vận chuyển", body: "Bạn nhận thông báo kèm mã vận đơn để theo dõi hành trình đơn hàng theo thời gian thực." },
                { step: "04", title: "Giao tới tay",       body: "Shipper liên hệ trước 30 phút. Nếu lần 1 không giao được, sẽ thử lại tối đa 2 lần." },
              ].map(item => (
                <div key={item.step} className="grid grid-cols-[48px_1fr] gap-6 py-6">
                  <span className="text-[10px] uppercase tracking-widest text-foreground-subtle pt-0.5">{item.step}</span>
                  <div>
                    <p className="text-sm font-light mb-1.5">{item.title}</p>
                    <p className="text-sm text-foreground-muted leading-[1.80]">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* FAQ link */}
      <Container>
        <div className="py-14 flex items-center justify-between gap-4 flex-wrap">
          <p className="text-sm text-foreground-muted">Có câu hỏi về đơn hàng của bạn?</p>
          <div className="flex items-center gap-6">
            <Link href="/faq" className="text-[10px] uppercase tracking-widest hover:text-foreground-muted transition-colors underline underline-offset-4">
              Xem FAQ
            </Link>
            <Link href="/returns" className="text-[10px] uppercase tracking-widest hover:text-foreground-muted transition-colors underline underline-offset-4">
              Chính sách đổi trả
            </Link>
          </div>
        </div>
      </Container>

    </main>
  )
}
