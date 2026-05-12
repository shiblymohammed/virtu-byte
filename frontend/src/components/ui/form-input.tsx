// components/ui/form-input.tsx
// SaaS-grade Input — forwardRef, error state, neon focus ring
"use client"

import * as React from "react"
import { cn } from "./cn"

export interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

export const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full h-[42px] bg-[var(--bg-elevated)] border border-white/10",
          "rounded-lg px-4 py-2 text-sm text-white font-normal",
          "placeholder:text-white/30",
          "focus:outline-none focus:ring-2 focus:ring-[var(--neon-purple)] focus:border-[var(--neon-purple)]",
          "hover:border-white/20",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          "transition-all duration-200",
          error && "border-[var(--status-cancelled)] focus:ring-[var(--status-cancelled)] focus:border-[var(--status-cancelled)]",
          className
        )}
        {...props}
      />
    )
  }
)

FormInput.displayName = "FormInput"
