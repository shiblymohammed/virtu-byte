// components/ui/form-select.tsx
// SaaS-grade native Select — forwardRef, error state, custom chevron
"use client"

import * as React from "react"
import { cn } from "./cn"

export interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean
}

export const FormSelect = React.forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ className, error, children, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn(
            "w-full h-[42px] bg-[var(--bg-elevated)] border border-white/10",
            "rounded-lg pl-4 pr-10 py-2 text-sm text-white",
            "appearance-none cursor-pointer",
            "focus:outline-none focus:ring-2 focus:ring-[var(--neon-purple)] focus:border-[var(--neon-purple)]",
            "hover:border-white/20",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            "transition-all duration-200",
            error && "border-[var(--status-cancelled)] focus:ring-[var(--status-cancelled)] focus:border-[var(--status-cancelled)]",
            className
          )}
          {...props}
        >
          {children}
        </select>
        {/* Custom chevron */}
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/40">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </div>
    )
  }
)

FormSelect.displayName = "FormSelect"
