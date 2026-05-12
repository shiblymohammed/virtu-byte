// components/dashboard/kpi-card.tsx
"use client"

import * as React from "react"
import Surface from "@/components/ui/surface"
import { MonoNumber, Body } from "@/components/ui/typography"
import { cn } from "@/components/ui/cn"

type Trend = "up" | "down" | "neutral"

type GradientName = "primary" | "secondary" | "pink" | "orange" | "green"

export interface KPICardProps {
  title: string
  value: string | number
  change?: string
  trend?: Trend
  gradient?: GradientName
  icon?: React.ReactNode
  loading?: boolean
  onClick?: () => void
  className?: string
}

const gradientBarStyles: Record<GradientName, string> = {
  primary:
    "bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-blue)]",
  secondary:
    "bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-blue)]",
  pink:
    "bg-gradient-to-r from-[var(--neon-pink)] to-[var(--neon-purple)]",
  orange:
    "bg-gradient-to-r from-[var(--neon-orange)] to-[var(--neon-pink)]",
  green:
    "bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)]",
}

const trendColors: Record<Trend, string> = {
  up: "text-[var(--neon-green-light)]",
  down: "text-[var(--status-cancelled)]",
  neutral: "text-white/50",
}

export default function KPICard({
  title,
  value,
  change,
  trend = "neutral",
  gradient = "primary",
  icon,
  loading = false,
  onClick,
  className,
}: KPICardProps) {
  if (loading) {
    return (
      <Surface variant="card" className={cn("relative overflow-hidden p-6", className)}>
        <div className={cn("absolute top-0 left-0 h-1 w-full", gradientBarStyles[gradient])} />
        <div className="flex flex-col gap-3 animate-pulse">
          <div className="h-4 w-3/5 rounded bg-white/10" />
          <div className="h-8 w-4/5 rounded bg-white/10" />
          <div className="h-3 w-2/5 rounded bg-white/10" />
        </div>
      </Surface>
    )
  }

  return (
    <Surface
      variant="card"
      interactive={!!onClick}
      className={cn(
        "relative overflow-hidden p-6 group",
        className
      )}
      onClick={onClick}
    >
      {/* Gradient accent bar */}
      <div
        className={cn(
          "absolute top-0 left-0 h-1 w-full transition-all duration-300",
          "group-hover:h-1.5",
          gradientBarStyles[gradient]
        )}
      />

      {/* Header with optional icon */}
      <div className="flex items-start justify-between mb-3">
        <Body className="uppercase tracking-wider text-xs font-medium">
          {title}
        </Body>
        {icon && (
          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[var(--foreground-secondary)] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3">
            {icon}
          </div>
        )}
      </div>

      {/* Value + Trend */}
      <div className="flex items-end justify-between">
        <MonoNumber className="text-3xl">
          {value}
        </MonoNumber>

        {change && (
          <span
            className={cn(
              "text-sm font-medium flex items-center gap-1",
              trendColors[trend]
            )}
          >
            {trend === "up" && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="18 15 12 9 6 15" />
              </svg>
            )}
            {trend === "down" && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            )}
            {change}
          </span>
        )}
      </div>
    </Surface>
  )
}
