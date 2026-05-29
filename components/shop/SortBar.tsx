"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { SlidersHorizontal } from "lucide-react"
import { cn } from "@/utils/cn"

const SORT_OPTIONS = [
  { value: "newest",     label: "Mới nhất" },
  { value: "price_asc",  label: "Giá: Thấp → Cao" },
  { value: "price_desc", label: "Giá: Cao → Thấp" },
  { value: "featured",   label: "Nổi bật" },
]

interface SortBarProps {
  count: number
  onFilterClick?: () => void
}

export function SortBar({ count, onFilterClick }: SortBarProps) {
  const router       = useRouter()
  const pathname     = usePathname()
  const searchParams = useSearchParams()
  const currentSort  = searchParams.get("sort") ?? "newest"

  const handleSort = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("sort", value)
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="flex items-center justify-between pb-6 border-b border-border mb-8">
      {/* Left: count + mobile filter button */}
      <div className="flex items-center gap-4">
        <button
          onClick={onFilterClick}
          className="lg:hidden flex items-center gap-2 text-[10px] uppercase tracking-widest text-foreground-muted hover:text-foreground transition-colors"
        >
          <SlidersHorizontal strokeWidth={1.5} className="w-3.5 h-3.5" />
          Filters
        </button>
        <p className="text-[10px] uppercase tracking-widest text-foreground-subtle hidden sm:block">
          {count} sản phẩm
        </p>
      </div>

      {/* Right: sort */}
      <div className="flex items-center gap-1">
        <span className="text-[10px] uppercase tracking-widest text-foreground-subtle mr-2 hidden sm:block">
          Sort:
        </span>
        <div className="flex items-center gap-3">
          {SORT_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => handleSort(opt.value)}
              className={cn(
                "text-[10px] uppercase tracking-widest transition-colors duration-150 hidden md:block",
                currentSort === opt.value
                  ? "text-foreground"
                  : "text-foreground-subtle hover:text-foreground-muted"
              )}
            >
              {opt.label}
            </button>
          ))}
          {/* Mobile: select dropdown */}
          <select
            value={currentSort}
            onChange={e => handleSort(e.target.value)}
            className="md:hidden text-xs bg-transparent border-b border-border py-1 focus:outline-none focus:border-border-focus"
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
