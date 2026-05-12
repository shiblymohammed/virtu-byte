// components/dashboard/chart-container.tsx
"use client"

import * as React from "react"
import Surface from "@/components/ui/surface"
import { Heading } from "@/components/ui/typography"
import { cn } from "@/components/ui/cn"

export interface ChartContainerProps {
  title: string
  description?: string
  action?: React.ReactNode
  children: React.ReactNode
  loading?: boolean
  height?: number | string
  className?: string
}

export default function ChartContainer({
  title,
  description,
  action,
  children,
  loading = false,
  height = 320,
  className,
}: ChartContainerProps) {
  return (
    <Surface
      variant="card"
      className={cn("p-6 animate-[fadeIn_0.4s_ease-out]", className)}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6 gap-4">
        <div className="flex-1 min-w-0">
          <Heading level={4} className="text-lg">
            {title}
          </Heading>
          {description && (
            <p className="text-sm text-[var(--foreground-tertiary)] mt-1 m-0">
              {description}
            </p>
          )}
        </div>
        {action && (
          <div className="flex-shrink-0">{action}</div>
        )}
      </div>

      {/* Chart area */}
      <div
        className="relative w-full"
        style={{ height: typeof height === "number" ? `${height}px` : height }}
      >
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <div className="w-8 h-8 border-2 border-white/10 border-t-[var(--neon-purple)] rounded-full animate-spin" />
            <p className="text-sm text-[var(--foreground-tertiary)]">
              Loading chart data...
            </p>
          </div>
        ) : (
          children
        )}
      </div>
    </Surface>
  )
}
