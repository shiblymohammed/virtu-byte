// components/ui/form-message.tsx
// Validation error or helper text below form fields
import * as React from "react"
import { cn } from "./cn"

interface FormMessageProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: "error" | "helper" | "success"
}

export function FormMessage({
  className,
  variant = "helper",
  ...props
}: FormMessageProps) {
  return (
    <p
      className={cn(
        "text-xs m-0",
        variant === "error" && "text-[var(--status-cancelled)]",
        variant === "success" && "text-[var(--neon-green-light)]",
        variant === "helper" && "text-white/40",
        className
      )}
      {...props}
    />
  )
}
