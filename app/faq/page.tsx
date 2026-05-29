import type { Metadata } from "next"
import Link from "next/link"
import { Container } from "@/components/layout/Container"

export const metadata: Metadata = {
  title: "FAQ — CHIN",
  description: "Câu hỏi thường gặp về đơn hàng, vận chuyển, đổi trả và hướng dẫn chọn size.",
}

const FAQ_SECTIONS = [
  {
    id: "orders",
    title: "Đơn hàng",
    questions: [
      {
        q: "Tôi có thể thay đổi hoặc hủy đơn hàng không?",
        a: "Bạn có thể hủy đơn trong vòng 2 giờ sau khi đặt, trước khi đơn được xử lý. Liên hệ chúng tôi qua email hoặc chat để được hỗ trợ.",
      },
      {
        q: "Đơn hàng của tôi đang ở đâu?",
        a: "Sau khi đặt hàng, bạn sẽ nhận email xác nhận kèm mã đơn. Theo dõi trạng thái đơn trong Dashboard → Đơn hàng của tôi.",
      },
      {
        q: "Tôi có thể đặt hàng mà không cần tài khoản không?",
        a: "Hiện tại cần tạo tài khoản để đặt hàng — điều này giúp bạn theo dõi đơn hàng và lịch sử mua dễ dàng hơn. Đăng ký chỉ mất 1 phút.",
      },
    ],
  },
  {
    id: "payment",
    title: "Thanh toán",
    questions: [
      {
        q: "Các phương thức thanh toán được chấp nhận?",
        a: "Hiện tại chúng tôi hỗ trợ thanh toán khi nhận hàng (COD). Thanh toán online qua thẻ và ví điện tử sẽ sớm có.",
      },
      {
        q: "Thanh toán COD hoạt động như thế nào?",
        a: "Bạn trả tiền mặt khi shipper giao hàng tới tay. Không cần chuẩn bị trước — chỉ cần có đúng số tiền ghi trên đơn (bao gồm phí ship).",
      },
      {
        q: "Hóa đơn có được gửi không?",
        a: "Email xác nhận đơn hàng sẽ được gửi ngay sau khi đặt thành công, kèm đầy đủ thông tin sản phẩm và tổng tiền.",
      },
    ],
  },
  {
    id: "size-guide",
    title: "Hướng dẫn chọn size",
    questions: [
      {
        q: "Bảng size của CHIN như thế nào?",
        a: "CHIN dùng sizing quốc tế: XS / S / M / L / XL. Hầu hết sản phẩm fit regular — không oversize, không slim quá. Nếu bạn ở giữa 2 size, lấy size lớn hơn.",
      },
      {
        q: "Làm sao để đo số đo đúng?",
        a: "Dùng thước dây, đo ở phần rộng nhất. Ngực: vòng quanh phần ngực to nhất. Eo: vòng quanh rốn. Hông: vòng quanh phần hông rộng nhất. Tất cả tính theo cm.",
      },
      {
        q: "Tôi có thể đổi size nếu mua nhầm không?",
        a: "Được — chúng tôi hỗ trợ đổi size trong vòng 7 ngày kể từ ngày nhận hàng, miễn là sản phẩm chưa qua sử dụng, còn nguyên tem nhãn. Xem chi tiết tại trang Đổi trả.",
      },
    ],
  },
  {
    id: "products",
    title: "Sản phẩm",
    questions: [
      {
        q: "Chất liệu vải có thông tin ở đâu?",
        a: "Mỗi trang sản phẩm có phần mô tả chất liệu chi tiết. Nếu cần thêm thông tin, liên hệ chúng tôi.",
      },
      {
        q: "Hướng dẫn giặt và bảo quản?",
        a: "Xem nhãn mác trên sản phẩm. Nguyên tắc chung: giặt tay hoặc máy gentle ở 30°C, không sấy, phơi lộn mặt trong bóng râm.",
      },
      {
        q: "Sản phẩm có restocking không?",
        a: "Một số item phổ biến sẽ được restock theo mùa. Theo dõi Instagram hoặc đăng ký newsletter để được thông báo sớm nhất.",
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <main className="min-h-screen">

      {/* Header */}
      <div className="border-b border-border">
        <Container>
          <div className="py-16 md:py-24 max-w-xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-4">Hỗ trợ</p>
            <h1 className="text-3xl md:text-5xl font-light tracking-tight mb-6">
              Câu hỏi<br />thường gặp.
            </h1>
            <p className="text-sm text-foreground-muted leading-[1.80]">
              Không tìm được câu trả lời? Email chúng tôi tại{" "}
              <a href="mailto:hello@chin.vn" className="text-foreground underline underline-offset-4 hover:text-foreground-muted transition-colors">
                hello@chin.vn
              </a>
            </p>
          </div>
        </Container>
      </div>

      {/* Jump links */}
      <div className="border-b border-border sticky top-[var(--nav-height,64px)] bg-background z-10">
        <Container>
          <div className="py-3 flex items-center gap-6 overflow-x-auto">
            {FAQ_SECTIONS.map(s => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-[10px] uppercase tracking-widest text-foreground-muted hover:text-foreground transition-colors whitespace-nowrap"
              >
                {s.title}
              </a>
            ))}
          </div>
        </Container>
      </div>

      {/* FAQ sections */}
      <Container>
        <div className="py-16 md:py-24 max-w-2xl">
          {FAQ_SECTIONS.map((section, si) => (
            <div
              key={section.id}
              id={section.id}
              className={si > 0 ? "pt-16 scroll-mt-24" : "scroll-mt-24"}
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-8">{section.title}</p>
              <div className="divide-y divide-border">
                {section.questions.map(item => (
                  <details key={item.q} className="group py-5">
                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                      <span className="text-sm font-light">{item.q}</span>
                      <span className="text-foreground-subtle shrink-0 transition-transform duration-200 group-open:rotate-45 text-lg leading-none">+</span>
                    </summary>
                    <p className="text-sm text-foreground-muted leading-[1.80] mt-4 pr-8">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* Contact CTA */}
      <div id="contact" className="border-t border-border scroll-mt-20">
        <Container>
          <div className="py-16 md:py-24 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-border p-6 flex flex-col gap-3">
              <p className="text-[10px] uppercase tracking-widest text-foreground-subtle">Email</p>
              <a
                href="mailto:hello@chin.vn"
                className="text-sm hover:text-foreground-muted transition-colors underline underline-offset-4"
              >
                hello@chin.vn
              </a>
              <p className="text-xs text-foreground-muted">Phản hồi trong 24 giờ làm việc</p>
            </div>
            <div className="border border-border p-6 flex flex-col gap-3">
              <p className="text-[10px] uppercase tracking-widest text-foreground-subtle">Instagram</p>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-foreground-muted transition-colors underline underline-offset-4"
              >
                @chin.vn
              </a>
              <p className="text-xs text-foreground-muted">DM cho câu hỏi nhanh</p>
            </div>
            <div className="border border-border p-6 flex flex-col gap-3">
              <p className="text-[10px] uppercase tracking-widest text-foreground-subtle">Đổi trả</p>
              <Link
                href="/returns"
                className="text-sm hover:text-foreground-muted transition-colors underline underline-offset-4"
              >
                Chính sách đổi trả
              </Link>
              <p className="text-xs text-foreground-muted">7 ngày đổi size, 14 ngày hoàn tiền</p>
            </div>
          </div>
        </Container>
      </div>

    </main>
  )
}
