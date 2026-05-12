// components/ui/switch.tsx
// Toggle switch with gradient active state and glow
"use client"

import * as React from "react"
import { cn } from "./cn"

interface SwitchProps {
  checked: boolean
  onChange: (value: boolean) => void
  label?: string
  disabled?: boolean
  size?: "sm" | "md"
}

export function Switch({
  checked,
  onChange,
  label,
  disabled = false,
  size = "md",
}: SwitchProps) {
  return (
    <label
      className={cn(
        "inline-flex items-center gap-3 cursor-pointer select-none",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          "relative inline-flex items-center rounded-full border-none cursor-pointer transition-all duration-200",
          size === "sm" ? "h-5 w-9" : "h-6 w-11",
          checked
            ? "bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-blue)] shadow-[0_0_12px_rgba(124,58,237,0.4)]"
            : "bg-white/10",
          disabled && "cursor-not-allowed"
        )}
      >
        <span
          className={cn(
            "inline-block rounded-full bg-white shadow-sm transition-transform duration-200",
            size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4",
            checked
              ? size === "sm" ? "translate-x-[18px]" : "translate-x-[22px]"
              : "translate-x-[3px]"
          )}
        />
      </button>
      {label && (
        <span className="text-sm text-white/80">{label}</span>
      )}
    </label>
  )
}
