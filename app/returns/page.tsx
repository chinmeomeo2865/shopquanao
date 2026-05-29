import type { Metadata } from "next"
import Link from "next/link"
import { Container } from "@/components/layout/Container"

export const metadata: Metadata = {
  title: "Returns & Exchanges — CHIN",
  description: "Chính sách đổi trả của CHIN — 7 ngày đổi size, 14 ngày hoàn tiền.",
}

const CONDITIONS = [
  "Chưa qua sử dụng, chưa giặt",
  "Còn nguyên tem nhãn đính kèm sản phẩm",
  "Không bị hư hỏng, ố bẩn hoặc có mùi",
  "Còn trong thời hạn đổi trả (7 ngày với đổi size, 14 ngày với hoàn tiền)",
  "Kèm theo đơn hàng gốc hoặc email xác nhận",
]

const NOT_ELIGIBLE = [
  "Sản phẩm trong danh mục Sale / Clearance",
  "Đồ lót, vớ, phụ kiện trực tiếp tiếp xúc da",
  "Sản phẩm đã giặt hoặc qua sử dụng",
  "Quà tặng (gift) được đặt với coupon đặc biệt",
]

export default function ReturnsPage() {
  return (
    <main className="min-h-screen">

      {/* Header */}
      <div className="border-b border-border">
        <Container>
          <div className="py-16 md:py-24 max-w-xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-4">Đổi trả</p>
            <h1 className="text-3xl md:text-5xl font-light tracking-tight mb-6">
              Mua không<br />vừa ý, đổi ngay.
            </h1>
            <p className="text-sm text-foreground-muted leading-[1.80]">
              Chúng tôi hiểu rằng mua đồ online có rủi ro về size và màu sắc.
              Vì vậy chúng tôi có chính sách đổi trả rõ ràng, không rắc rối.
            </p>
          </div>
        </Container>
      </div>

      {/* Policy summary cards */}
      <div className="border-b border-border">
        <Container>
          <div className="py-16 md:py-24">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-10">Tóm tắt chính sách</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Đổi size",
                  timeline: "7 ngày",
                  body: "Nhận hàng không vừa size? Đổi ngay — không tính phí lần đầu.",
                  sub: "Phí ship đổi: khách chịu",
                },
                {
                  title: "Đổi sản phẩm",
                  timeline: "7 ngày",
                  body: "Muốn đổi sang màu khác hoặc sản phẩm khác cùng giá trị.",
                  sub: "Phí ship đổi: khách chịu",
                },
                {
                  title: "Hoàn tiền",
                  timeline: "14 ngày",
                  body: "Sản phẩm lỗi từ nhà sản xuất hoặc giao sai — hoàn tiền 100%.",
                  sub: "Phí ship: CHIN chịu",
                },
              ].map(c => (
                <div key={c.title} className="border border-border p-8 flex flex-col gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mb-2">{c.title}</p>
                    <p className="text-3xl font-light tabular-nums">{c.timeline}</p>
                  </div>
                  <p className="text-sm text-foreground-muted leading-[1.80] flex-1">{c.body}</p>
                  <p className="text-xs text-foreground-subtle border-t border-border pt-4">{c.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Conditions */}
      <div className="border-b border-border">
        <Container>
          <div className="py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-8">Điều kiện đổi trả</p>
              <ul className="space-y-4">
                {CONDITIONS.map(c => (
                  <li key={c} className="flex items-start gap-3 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground mt-1.5 shrink-0" />
                    <span className="text-foreground-muted leading-[1.80]">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-8">Không áp dụng cho</p>
              <ul className="space-y-4">
                {NOT_ELIGIBLE.map(c => (
                  <li key={c} className="flex items-start gap-3 text-sm">
                    <span className="text-foreground-subtle mt-0.5 shrink-0 text-base leading-none">—</span>
                    <span className="text-foreground-muted leading-[1.80]">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* How to return */}
      <div className="border-b border-border">
        <Container>
          <div className="py-16 md:py-24 max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-10">Cách thực hiện đổi trả</p>
            <div className="space-y-0 divide-y divide-border">
              {[
                {
                  step: "01",
                  title: "Liên hệ chúng tôi",
                  body: "Email hello@chin.vn với tiêu đề \"Đổi trả - [Mã đơn hàng]\". Mô tả lý do và kèm ảnh sản phẩm nếu có lỗi.",
                },
                {
                  step: "02",
                  title: "Nhận xác nhận",
                  body: "Chúng tôi xác nhận yêu cầu trong 1 ngày làm việc và gửi hướng dẫn đóng gói + địa chỉ gửi về.",
                },
                {
                  step: "03",
                  title: "Gửi hàng về",
                  body: "Đóng gói cẩn thận, dán nhãn theo hướng dẫn. Giữ biên lai vận chuyển để đối chiếu nếu cần.",
                },
                {
                  step: "04",
                  title: "Nhận hàng mới hoặc hoàn tiền",
                  body: "Sau khi nhận được hàng trả, chúng tôi xử lý trong 2–3 ngày. Hoàn tiền qua tài khoản ngân hàng trong 5–7 ngày làm việc.",
                },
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

      {/* Contact */}
      <Container>
        <div className="py-14 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="text-sm text-foreground-muted">Cần hỗ trợ trực tiếp?</p>
            <a
              href="mailto:hello@chin.vn"
              className="text-sm text-foreground hover:text-foreground-muted transition-colors underline underline-offset-4"
            >
              hello@chin.vn
            </a>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/faq" className="text-[10px] uppercase tracking-widest hover:text-foreground-muted transition-colors underline underline-offset-4">
              FAQ
            </Link>
            <Link href="/shipping" className="text-[10px] uppercase tracking-widest hover:text-foreground-muted transition-colors underline underline-offset-4">
              Thông tin vận chuyển
            </Link>
          </div>
        </div>
      </Container>

    </main>
  )
}
