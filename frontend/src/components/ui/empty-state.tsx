"use client"

import * as React from "react"
import { cn } from "./cn"
import { Button } from "./Button"

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode
  title: string
  description: string
  action?: {
    label: string
    onClick: () => void
  }
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, icon, title, description, action, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col items-center justify-center text-center",
          "py-16 px-8",
          className
        )}
        {...props}
      >
        {/* Icon */}
        <div
          className="mb-4 flex items-center justify-center"
          style={{
            width: "64px",
            height: "64px",
            color: "var(--foreground-secondary)",
          }}
        >
          {icon}
        </div>

        {/* Title */}
        <h3
          className="mb-2 text-2xl font-semibold"
          style={{ color: "var(--foreground)" }}
        >
          {title}
        </h3>

        {/* Description */}
        <p
          className="mb-6 max-w-md text-base"
          style={{ color: "var(--foreground-secondary)" }}
        >
          {description}
        </p>

        {/* Optional Action Button */}
        {action && (
          <Button variant="primary" onClick={action.onClick}>
            {action.label}
          </Button>
        )}
      </div>
    )
  }
)

EmptyState.displayName = "EmptyState"

export default EmptyState
