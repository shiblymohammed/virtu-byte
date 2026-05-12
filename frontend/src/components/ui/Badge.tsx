// components/ui/Badge.tsx
"use client"

import * as React from "react"
import { cn } from "./cn"

type BadgeVariant =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "outline"
  // Order status variants (domain-specific)
  | "pending"
  | "confirmed"
  | "preparing"
  | "served"
  | "cancelled"

type BadgeSize = "sm" | "md" | "lg"

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
  pulse?: boolean
}

const variantStyles: Record<BadgeVariant, string> = {
  // Generic
  default:
    "bg-white/10 text-[var(--foreground-secondary)]",
  primary:
    "bg-[rgba(124,58,237,0.2)] text-[var(--neon-purple-light)]",
  success:
    "bg-[rgba(16,185,129,0.2)] text-[var(--neon-green-light)]",
  warning:
    "bg-[rgba(245,158,11,0.2)] text-[var(--status-pending)]",
  error:
    "bg-[rgba(239,68,68,0.2)] text-[var(--status-cancelled)]",
  info:
    "bg-[rgba(6,182,212,0.2)] text-[var(--neon-cyan-light)]",
  outline:
    "bg-transparent border border-[var(--border)] text-[var(--foreground)]",
  // Order status (solid fills for visibility)
  pending:
    "bg-[var(--status-pending)] text-white",
  confirmed:
    "bg-[var(--status-confirmed)] text-white",
  preparing:
    "bg-[var(--status-preparing)] text-white",
  served:
    "bg-[var(--status-served)] text-white",
  cancelled:
    "bg-[var(--status-cancelled)] text-white",
}

const sizeStyles: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-xs h-5",
  md: "px-3 py-1 text-xs h-6",
  lg: "px-4 py-1.5 text-sm h-7",
}

export default function Badge({
  variant = "default",
  size = "md",
  dot = false,
  pulse = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-medium rounded-full whitespace-nowrap transition-all duration-200",
        variantStyles[variant],
        sizeStyles[size],
        (pulse) && "animate-[glowPulse_2s_infinite]",
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full bg-current",
            "animate-pulse"
          )}
        />
      )}
      {children}
    </span>
  )
}
