"use client"

import { cn } from "@/utils/cn"

interface SizeSelectorProps {
  sizes: string[]
  selected: string
  onChange: (size: string) => void
}

export function SizeSelector({ sizes, selected, onChange }: SizeSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">Size</span>
        <button className="text-[10px] uppercase tracking-widest underline underline-offset-4 text-foreground-subtle hover:text-foreground transition-colors">
          Size guide
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map(size => (
          <button
            key={size}
            onClick={() => onChange(size)}
            className={cn(
              "h-9 min-w-[44px] px-2 text-xs uppercase tracking-wider border transition-all duration-150",
              selected === size
                ? "bg-foreground text-background border-foreground"
                : "border-border text-foreground hover:border-border-strong"
            )}
          >
            {size}
          </button>
        ))}
      </div>
      {!selected && (
        <p className="text-[10px] text-foreground-subtle">Chọn size để thêm vào giỏ hàng</p>
      )}
    </div>
  )
}
