// components/ui/form-textarea.tsx
// SaaS-grade Textarea — forwardRef, error state, neon focus ring
"use client"

import * as React from "react"
import { cn } from "./cn"

export interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

export const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full min-h-[100px] bg-[var(--bg-elevated)] border border-white/10",
          "rounded-lg px-4 py-3 text-sm text-white font-normal resize-vertical",
          "placeholder:text-white/30 font-[inherit]",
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

FormTextarea.displayName = "FormTextarea"
