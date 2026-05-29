import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/utils/cn"

const badgeVariants = cva(
  "inline-flex items-center text-[10px] uppercase tracking-widest font-medium select-none",
  {
    variants: {
      variant: {
        // Solid black — "NEW", "FEATURED"
        default: "bg-foreground text-background px-2 py-0.5",

        // White + black border — "-20%", sale badges
        sale: "bg-background text-foreground border border-foreground px-2 py-0.5",

        // Outlined subtle — category tags, filters
        outline: "border border-border text-foreground-muted px-2.5 py-1",

        // Ghost — very subtle tag
        ghost: "bg-surface text-foreground-muted px-2.5 py-1",

        // For out of stock
        muted: "bg-surface text-foreground-subtle px-2 py-0.5",
      },
      size: {
        sm: "text-[9px] px-1.5 py-0.5",
        md: "",           // default from cva base
        lg: "text-xs px-3 py-1",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }

/* ============================================================
   USAGE EXAMPLES

   <Badge>New</Badge>
   <Badge variant="sale">-30%</Badge>
   <Badge variant="outline">T-Shirts</Badge>
   <Badge variant="muted">Out of stock</Badge>
   <Badge variant="ghost" size="lg">Streetwear</Badge>
   ============================================================ */
