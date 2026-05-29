"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"
import { cn } from "@/utils/cn"

const buttonVariants = cva(
  // Base — always applied
  [
    "inline-flex items-center justify-center gap-2",
    "text-2xs tracking-widest uppercase font-medium",
    "transition-colors duration-200 ease-out",
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-focus focus-visible:ring-offset-1",
    "disabled:pointer-events-none disabled:opacity-40",
    "select-none",
  ],
  {
    variants: {
      variant: {
        // Black button — primary CTA
        primary: [
          "bg-primary text-primary-foreground",
          "hover:bg-primary-hover active:bg-primary-active",
        ],
        // White + black border — secondary CTA
        secondary: [
          "border border-foreground bg-transparent text-foreground",
          "hover:bg-foreground hover:text-background",
          "active:bg-primary-hover active:text-background",
        ],
        // Outlined — subtle variant
        outline: [
          "border border-border bg-transparent text-foreground",
          "hover:border-border-strong hover:bg-surface",
          "active:bg-surface-active",
        ],
        // No border, no bg — minimal
        ghost: [
          "bg-transparent text-foreground",
          "hover:bg-surface active:bg-surface-active",
        ],
        // Text with underline on hover
        link: [
          "bg-transparent text-foreground underline-offset-4",
          "hover:underline",
          "p-0 h-auto",
        ],
        // Inverted — for dark backgrounds
        inverse: [
          "bg-background text-foreground",
          "hover:bg-background-subtle active:bg-surface",
        ],
      },
      size: {
        xs:   "h-7  px-3  text-[10px]",
        sm:   "h-9  px-5",
        md:   "h-11 px-7",
        lg:   "h-12 px-8  text-xs",
        xl:   "h-14 px-10 text-xs",
        // Icon buttons — square
        icon:    "h-10 w-10 p-0",
        "icon-sm": "h-8  w-8  p-0",
        "icon-lg": "h-12 w-12 p-0",
        // Full width
        full: "h-11 w-full px-7",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      loading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.5} />
        ) : leftIcon ? (
          <span className="shrink-0">{leftIcon}</span>
        ) : null}

        {children}

        {!loading && rightIcon && (
          <span className="shrink-0">{rightIcon}</span>
        )}
      </button>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

/* ============================================================
   USAGE EXAMPLES

   <Button>Add to Cart</Button>
   <Button variant="secondary">View Details</Button>
   <Button variant="outline" size="sm">Filter</Button>
   <Button variant="ghost" size="icon"><Heart /></Button>
   <Button loading>Processing...</Button>
   <Button size="full">Checkout</Button>
   <Button variant="link">View all →</Button>
   ============================================================ */
