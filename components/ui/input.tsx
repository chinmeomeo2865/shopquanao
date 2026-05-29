"use client"

import * as React from "react"
import { cn } from "@/utils/cn"

/* ============================================================
   BASE INPUT — underline editorial style (fashion default)
   ============================================================ */

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  variant?: "underline" | "bordered"
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      label,
      error,
      hint,
      leftIcon,
      rightIcon,
      variant = "underline",
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-")

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-2xs uppercase tracking-widest text-foreground-muted"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <span className="absolute left-0 flex items-center text-foreground-subtle pointer-events-none">
              {leftIcon}
            </span>
          )}

          <input
            id={inputId}
            type={type}
            ref={ref}
            className={cn(
              "w-full bg-transparent text-sm text-foreground",
              "placeholder:text-foreground-subtle",
              "transition-colors duration-200 ease-out",
              "focus:outline-none",
              "disabled:cursor-not-allowed disabled:opacity-40",
              // Underline variant (fashion editorial default)
              variant === "underline" && [
                "border-b border-border py-2.5",
                "focus:border-foreground",
                error && "border-foreground",
                leftIcon && "pl-7",
                rightIcon && "pr-7",
              ],
              // Full border variant
              variant === "bordered" && [
                "border border-border px-4 py-3",
                "focus:border-border-focus",
                error && "border-foreground",
                leftIcon && "pl-10",
                rightIcon && "pr-10",
              ],
              className
            )}
            {...props}
          />

          {rightIcon && (
            <span className="absolute right-0 flex items-center text-foreground-subtle">
              {rightIcon}
            </span>
          )}
        </div>

        {error && (
          <p className="text-xs text-foreground tracking-wide">{error}</p>
        )}
        {hint && !error && (
          <p className="text-xs text-foreground-subtle">{hint}</p>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"

/* ============================================================
   TEXTAREA
   ============================================================ */

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?: string
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-")

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-2xs uppercase tracking-widest text-foreground-muted"
          >
            {label}
          </label>
        )}
        <textarea
          id={inputId}
          ref={ref}
          className={cn(
            "w-full bg-transparent text-sm text-foreground resize-none",
            "border border-border px-4 py-3",
            "placeholder:text-foreground-subtle",
            "transition-colors duration-200",
            "focus:outline-none focus:border-border-focus",
            "disabled:cursor-not-allowed disabled:opacity-40",
            error && "border-foreground",
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-xs text-foreground tracking-wide">{error}</p>
        )}
        {hint && !error && (
          <p className="text-xs text-foreground-subtle">{hint}</p>
        )}
      </div>
    )
  }
)
Textarea.displayName = "Textarea"

/* ============================================================
   SELECT
   ============================================================ */

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: { value: string; label: string }[]
  placeholder?: string
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, placeholder, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-")

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-2xs uppercase tracking-widest text-foreground-muted"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            id={inputId}
            ref={ref}
            className={cn(
              "w-full appearance-none bg-transparent text-sm text-foreground",
              "border-b border-border py-2.5 pr-8",
              "transition-colors duration-200",
              "focus:outline-none focus:border-border-focus",
              "disabled:cursor-not-allowed disabled:opacity-40",
              error && "border-foreground",
              className
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {/* Chevron */}
          <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
        {error && (
          <p className="text-xs text-foreground tracking-wide">{error}</p>
        )}
      </div>
    )
  }
)
Select.displayName = "Select"

/* ============================================================
   NEWSLETTER INPUT — inline style for footer/banners
   ============================================================ */

interface NewsletterInputProps {
  placeholder?: string
  buttonLabel?: string
  onSubmit?: (email: string) => void
  className?: string
}

function NewsletterInput({
  placeholder = "Enter your email",
  buttonLabel = "→",
  onSubmit,
  className,
}: NewsletterInputProps) {
  const [value, setValue] = React.useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (value && onSubmit) onSubmit(value)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex items-center border-b border-border-strong", className)}
    >
      <input
        type="email"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent text-sm py-2.5 pr-4 focus:outline-none placeholder:text-foreground-subtle"
        required
      />
      <button
        type="submit"
        className="text-sm text-foreground hover:text-foreground-muted transition-colors duration-200 py-2.5 pl-2 shrink-0"
      >
        {buttonLabel}
      </button>
    </form>
  )
}

export { Input, Textarea, Select, NewsletterInput }

/* ============================================================
   USAGE EXAMPLES

   <Input label="Email" type="email" placeholder="you@example.com" />
   <Input label="Search" leftIcon={<Search className="w-4 h-4" />} variant="underline" />
   <Input label="Password" type="password" error="Incorrect password" />
   <Input variant="bordered" placeholder="Your name" />
   <Textarea label="Note" rows={4} />
   <Select label="Size" options={[{value:"S",label:"S"},{value:"M",label:"M"}]} />
   <NewsletterInput onSubmit={(email) => console.log(email)} />
   ============================================================ */
