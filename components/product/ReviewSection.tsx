import { Star } from "lucide-react"
import type { Review } from "@/types"
import { cn } from "@/utils/cn"

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const s = size === "md" ? "w-4 h-4" : "w-3 h-3"
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star
          key={i}
          strokeWidth={1.5}
          className={cn(s, i <= rating ? "fill-foreground stroke-foreground" : "stroke-foreground-subtle")}
        />
      ))}
    </div>
  )
}

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000)
  if (days === 0) return "Hôm nay"
  if (days === 1) return "Hôm qua"
  if (days < 30) return `${days} ngày trước`
  if (days < 365) return `${Math.floor(days/30)} tháng trước`
  return `${Math.floor(days/365)} năm trước`
}

interface ReviewSectionProps {
  reviews: Review[]
  productId: string
}

export function ReviewSection({ reviews }: ReviewSectionProps) {
  const avg = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0

  return (
    <section className="py-16 border-t border-border">
      <div className="flex items-start justify-between mb-10">
        <div>
          <h2 className="text-xl font-light tracking-tight mb-1">Đánh giá</h2>
          {reviews.length > 0 && (
            <div className="flex items-center gap-2">
              <StarRating rating={Math.round(avg)} size="md" />
              <span className="text-sm text-foreground-muted">
                {avg.toFixed(1)} / 5 · {reviews.length} đánh giá
              </span>
            </div>
          )}
        </div>
      </div>

      {reviews.length === 0 ? (
        <p className="text-sm text-foreground-subtle">Chưa có đánh giá nào. Hãy là người đầu tiên!</p>
      ) : (
        <div className="flex flex-col divide-y divide-border">
          {reviews.map(review => (
            <div key={review.id} className="py-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="text-sm font-medium">{review.user?.name ?? "Ẩn danh"}</p>
                  <StarRating rating={review.rating} />
                </div>
                <span className="text-[10px] text-foreground-subtle shrink-0">
                  {timeAgo(review.created_at)}
                </span>
              </div>
              <p className="text-sm text-foreground-muted leading-relaxed">{review.comment}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
