"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { useCallback, useState } from "react"
import { ChevronDown, X } from "lucide-react"
import { cn } from "@/utils/cn"
import { CATEGORIES, SIZES, GENDERS } from "@/lib/mock-data"

interface FilterSidebarProps {
  className?: string
  onClose?: () => void  // for mobile drawer
}

function useFilter() {
  const router       = useRouter()
  const pathname     = usePathname()
  const searchParams = useSearchParams()

  const get = (key: string) => searchParams.get(key) ?? ""

  const set = useCallback((key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set(key, value)
    else params.delete(key)
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }, [router, pathname, searchParams])

  const toggle = useCallback((key: string, value: string) => {
    const current = get(key)
    set(key, current === value ? "" : value)
  }, [get, set])

  const clearAll = useCallback(() => {
    router.push(pathname, { scroll: false })
  }, [router, pathname])

  const activeCount = ["category","size","gender","minPrice","maxPrice","sale"]
    .filter(k => !!searchParams.get(k)).length

  return { get, set, toggle, clearAll, activeCount }
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-4 text-left"
      >
        <span className="text-xs uppercase tracking-[0.2em]">{title}</span>
        <ChevronDown
          strokeWidth={1.5}
          className={cn("w-4 h-4 text-foreground-subtle transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open && <div className="pb-4">{children}</div>}
    </div>
  )
}

export function FilterSidebar({ className, onClose }: FilterSidebarProps) {
  const { get, toggle, set, clearAll, activeCount } = useFilter()

  return (
    <aside className={cn("w-full", className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs uppercase tracking-[0.2em]">
          Filters {activeCount > 0 && <span className="ml-1 text-foreground-subtle">({activeCount})</span>}
        </span>
        <div className="flex items-center gap-3">
          {activeCount > 0 && (
            <button onClick={clearAll} className="text-[10px] uppercase tracking-widest text-foreground-subtle hover:text-foreground transition-colors">
              Clear all
            </button>
          )}
          {onClose && (
            <button onClick={onClose} className="lg:hidden">
              <X strokeWidth={1.5} className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category */}
      <FilterGroup title="Category">
        <div className="flex flex-col gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => toggle("category", cat.toLowerCase().replace(/\s+/g, "-"))}
              className={cn(
                "text-sm text-left transition-colors duration-150",
                get("category") === cat.toLowerCase().replace(/\s+/g, "-")
                  ? "text-foreground font-medium"
                  : "text-foreground-muted hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </FilterGroup>

      {/* Size */}
      <FilterGroup title="Size">
        <div className="flex flex-wrap gap-2">
          {SIZES.map(s => (
            <button
              key={s}
              onClick={() => toggle("size", s)}
              className={cn(
                "h-8 min-w-[36px] px-2 text-[11px] uppercase tracking-wider border transition-colors duration-150",
                get("size") === s
                  ? "bg-foreground text-background border-foreground"
                  : "border-border text-foreground-muted hover:border-border-strong hover:text-foreground"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterGroup>

      {/* Gender */}
      <FilterGroup title="Gender">
        <div className="flex flex-col gap-2">
          {GENDERS.map(g => (
            <button
              key={g.value}
              onClick={() => set("gender", g.value)}
              className={cn(
                "text-sm text-left transition-colors duration-150",
                get("gender") === g.value
                  ? "text-foreground font-medium"
                  : "text-foreground-muted hover:text-foreground"
              )}
            >
              {g.label}
            </button>
          ))}
        </div>
      </FilterGroup>

      {/* Price */}
      <FilterGroup title="Price">
        <div className="flex flex-col gap-2">
          {[
            { label: "Under ₫500K", max: "500000" },
            { label: "₫500K – ₫1M",  max: "1000000", min: "500000" },
            { label: "₫1M – ₫2M",    max: "2000000", min: "1000000" },
            { label: "Over ₫2M",      min: "2000000" },
          ].map(({ label, min, max }) => {
            const active = get("minPrice") === (min ?? "") && get("maxPrice") === (max ?? "")
            return (
              <button
                key={label}
                onClick={() => {
                  if (active) {
                    set("minPrice", ""); set("maxPrice", "")
                  } else {
                    set("minPrice", min ?? ""); set("maxPrice", max ?? "")
                  }
                }}
                className={cn(
                  "text-sm text-left transition-colors duration-150",
                  active ? "text-foreground font-medium" : "text-foreground-muted hover:text-foreground"
                )}
              >
                {label}
              </button>
            )
          })}
        </div>
      </FilterGroup>

      {/* Sale */}
      <FilterGroup title="Offers">
        <button
          onClick={() => toggle("sale", "true")}
          className={cn(
            "text-sm transition-colors duration-150",
            get("sale") === "true" ? "text-foreground font-medium" : "text-foreground-muted hover:text-foreground"
          )}
        >
          Sale items only
        </button>
      </FilterGroup>
    </aside>
  )
}
