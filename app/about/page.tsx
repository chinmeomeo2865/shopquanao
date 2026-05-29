import type { Metadata } from "next"
import Link from "next/link"
import { Container } from "@/components/layout/Container"

export const metadata: Metadata = {
  title: "About — CHIN",
  description: "Câu chuyện đằng sau CHIN — thương hiệu thời trang minimal dành cho thế hệ trẻ Việt Nam.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">

      {/* Hero */}
      <div className="border-b border-border">
        <Container>
          <div className="py-20 md:py-32 max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-6">About CHIN</p>
            <h1 className="text-4xl md:text-6xl font-light tracking-tight leading-[0.92] mb-8">
              Thời trang<br />không ồn ào.
            </h1>
            <p className="text-base text-foreground-muted leading-[1.85] max-w-lg">
              CHIN ra đời từ niềm tin rằng quần áo đẹp nhất là những thứ bạn mặc mỗi ngày — không phải chỉ để chụp ảnh.
              Chúng tôi thiết kế cho người thực, cuộc sống thực.
            </p>
          </div>
        </Container>
      </div>

      {/* Story */}
      <div className="border-b border-border">
        <Container>
          <div className="py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-6">Câu chuyện</p>
              <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-6">
                Bắt đầu từ một chiếc áo trắng.
              </h2>
              <div className="space-y-4 text-sm text-foreground-muted leading-[1.80]">
                <p>
                  CHIN được thành lập tại Hà Nội với một ý tưởng đơn giản: tạo ra những bộ cơ bản chất lượng
                  mà không cần bỏ ra cả tháng lương. Minimal không có nghĩa là nhàm chán — đó là sự tự tin
                  khi bạn không cần phô trương.
                </p>
                <p>
                  Mỗi sản phẩm của chúng tôi đều trải qua ít nhất 3 vòng mẫu thử trước khi sản xuất.
                  Chất liệu được chọn từ những nhà cung cấp có tiêu chuẩn rõ ràng về môi trường và lao động.
                </p>
                <p>
                  Chúng tôi tin vào slow fashion — mua ít hơn nhưng tốt hơn. Và chúng tôi thiết kế theo triết lý đó.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-8">
              {[
                { num: "2023", label: "Năm thành lập" },
                { num: "62+",  label: "Sản phẩm" },
                { num: "5",    label: "Categories" },
                { num: "HN",   label: "Trụ sở Hà Nội" },
              ].map(s => (
                <div key={s.num} className="flex items-baseline gap-4 border-b border-border pb-6">
                  <span className="text-3xl font-light tabular-nums">{s.num}</span>
                  <span className="text-xs text-foreground-muted uppercase tracking-widest">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Sustainability */}
      <div id="sustainability" className="border-b border-border scroll-mt-20">
        <Container>
          <div className="py-20 md:py-28 max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-6">Sustainability</p>
            <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-8">
              Làm ít hơn, làm tốt hơn.
            </h2>
            <div className="space-y-6">
              {[
                {
                  title: "Chất liệu có trách nhiệm",
                  body: "Chúng tôi ưu tiên cotton hữu cơ, vải tái chế và các nhà cung cấp có chứng nhận OEKO-TEX. Không dùng hóa chất độc hại trong quy trình nhuộm.",
                },
                {
                  title: "Sản xuất nhỏ theo batch",
                  body: "Không sản xuất dư thừa. Mỗi đợt hàng được tính toán theo nhu cầu thực tế — tồn kho ít hơn, lãng phí ít hơn.",
                },
                {
                  title: "Đóng gói tối thiểu",
                  body: "Túi giấy tái chế, nhãn in từ mực gốc nước. Không túi nhựa, không filler. Nếu bạn không cần hộp quà, chúng tôi sẽ không dùng.",
                },
              ].map(item => (
                <div key={item.title} className="border-l-2 border-border pl-6">
                  <p className="text-sm font-medium mb-1.5">{item.title}</p>
                  <p className="text-sm text-foreground-muted leading-[1.80]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Press */}
      <div id="press" className="border-b border-border scroll-mt-20">
        <Container>
          <div className="py-20 md:py-28">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle mb-6">Press</p>
            <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-12">
              Người ta nói về chúng tôi.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "\"CHIN đang làm điều mà rất ít thương hiệu Việt làm được — minimal thực sự, không phải minimal giả vờ.\"",
                  source: "Stylist Magazine VN, 2024",
                },
                {
                  quote: "\"Những chiếc áo tưởng đơn giản nhưng khi mặc vào mới thấy sự khác biệt ở từng đường may.\"",
                  source: "Elle Vietnam, 2024",
                },
                {
                  quote: "\"Thương hiệu nội địa đáng để đầu tư tủ đồ cơ bản.\"",
                  source: "Kenh14, 2025",
                },
              ].map(item => (
                <div key={item.source} className="flex flex-col gap-4 border border-border p-6">
                  <p className="text-sm text-foreground-muted leading-[1.80] italic">{item.quote}</p>
                  <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mt-auto">{item.source}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 pt-8 border-t border-border">
              <p className="text-sm text-foreground-muted mb-4">Liên hệ báo chí:</p>
              <a
                href="mailto:press@chin.vn"
                className="text-sm text-foreground hover:text-foreground-muted transition-colors underline underline-offset-4"
              >
                press@chin.vn
              </a>
            </div>
          </div>
        </Container>
      </div>

      {/* CTA */}
      <Container>
        <div className="py-20 md:py-28 flex flex-col items-center text-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-foreground-subtle">Khám phá</p>
          <h2 className="text-2xl md:text-3xl font-light tracking-tight">Bộ sưu tập mới nhất.</h2>
          <Link
            href="/shop"
            className="mt-2 h-11 px-8 bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors inline-flex items-center"
          >
            Shop Now
          </Link>
        </div>
      </Container>

    </main>
  )
}
