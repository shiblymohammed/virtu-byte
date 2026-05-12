// components/ui/Button.tsx
"use client"

import * as React from "react"
import { cn } from "./cn"

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "success"

type ButtonSize = "sm" | "md" | "lg" | "xl"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  glow?: boolean
  icon?: React.ReactNode
  iconPosition?: "left" | "right"
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-blue)] text-white shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5",
  secondary:
    "bg-[var(--bg-card)] border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--bg-glass-hover)] hover:border-[var(--border-hover)]",
  outline:
    "bg-transparent border border-[var(--neon-purple)] text-[var(--neon-purple-light)] hover:bg-[rgba(124,58,237,0.1)]",
  ghost:
    "bg-transparent text-[var(--foreground)] hover:bg-[var(--bg-glass-hover)]",
  danger:
    "bg-[var(--status-cancelled)] text-white hover:opacity-90 hover:shadow-[var(--shadow-md)]",
  success:
    "bg-[var(--status-served)] text-white hover:opacity-90 hover:shadow-[var(--shadow-md)]",
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm gap-1.5 rounded-lg",
  md: "h-10 px-4 text-sm gap-2 rounded-lg",
  lg: "h-12 px-6 text-base gap-2 rounded-xl",
  xl: "h-14 px-8 text-lg gap-2.5 rounded-2xl",
}

export const Button = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      glow = false,
      disabled,
      icon,
      iconPosition = "left",
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-200 ease-out cursor-pointer border-none outline-none whitespace-nowrap",
          "active:scale-[0.96]",
          "focus-visible:outline-2 focus-visible:outline-[var(--neon-purple)] focus-visible:outline-offset-2",
          variantStyles[variant],
          sizeStyles[size],
          glow && "animate-[glowPulse_2s_infinite]",
          (disabled || loading) && "opacity-50 cursor-not-allowed !transform-none",
          loading && "cursor-wait",
          className
        )}
        {...props}
      >
        {loading ? (
          <>
            <svg
              className="animate-spin"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Loading...</span>
          </>
        ) : (
          <>
            {icon && iconPosition === "left" && (
              <span className="inline-flex items-center">{icon}</span>
            )}
            <span>{children}</span>
            {icon && iconPosition === "right" && (
              <span className="inline-flex items-center">{icon}</span>
            )}
          </>
        )}
      </button>
    )
  }
)

Button.displayName = "Button"

export default Button
