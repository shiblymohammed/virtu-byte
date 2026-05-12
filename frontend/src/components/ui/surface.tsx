// components/ui/surface.tsx
"use client"

import * as React from "react"
import { cn } from "./cn"

type SurfaceVariant =
  | "card"
  | "glass"
  | "elevated"
  | "sidebar"
  | "flat"
  | "gradient"

export interface SurfaceProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SurfaceVariant
  interactive?: boolean
  padding?: "none" | "sm" | "md" | "lg" | "xl"
  radius?: "none" | "sm" | "md" | "lg" | "xl" | "full"
  hover?: boolean
  children?: React.ReactNode
}

const variantStyles: Record<SurfaceVariant, string> = {
  card:
    "bg-[var(--bg-card)] shadow-[var(--shadow-sm)] border border-[var(--border)] rounded-xl",
  glass:
    "bg-[var(--bg-glass)] backdrop-blur-[16px] border border-white/10 shadow-[var(--shadow-glass)] rounded-xl",
  elevated:
    "bg-[var(--bg-elevated)] shadow-[var(--shadow-md)] border border-[var(--border)] rounded-xl",
  sidebar:
    "bg-[var(--bg-sidebar)] border-r border-white/5",
  flat:
    "bg-[var(--bg-card)] border border-[var(--border)]",
  gradient:
    "bg-gradient-to-br from-[var(--neon-purple)] to-[var(--neon-blue)] border-none shadow-[var(--shadow-md)]",
}

const paddingStyles: Record<string, string> = {
  none: "p-0",
  sm: "p-2",
  md: "p-4",
  lg: "p-6",
  xl: "p-8",
}

const radiusStyles: Record<string, string> = {
  none: "rounded-none",
  sm: "rounded-lg",
  md: "rounded-xl",
  lg: "rounded-2xl",
  xl: "rounded-3xl",
  full: "rounded-full",
}

export default function Surface({
  className,
  variant = "card",
  interactive = false,
  padding = "md",
  radius,
  hover = false,
  children,
  ...props
}: SurfaceProps) {
  return (
    <div
      className={cn(
        "relative transition-all duration-200 ease-out",
        variantStyles[variant],
        paddingStyles[padding],
        radius && radiusStyles[radius],
        (interactive || hover) &&
          "cursor-pointer hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]",
        variant === "glass" && (interactive || hover) &&
          "hover:bg-[var(--bg-glass-hover)] hover:border-white/15",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
