// components/ui/form-label.tsx
// Standalone form label — works with FormField or standalone
import * as React from "react"
import { cn } from "./cn"

interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean
}

export function FormLabel({ className, required, children, ...props }: FormLabelProps) {
  return (
    <label
      className={cn(
        "text-sm font-medium text-white/80",
        className
      )}
      {...props}
    >
      {children}
      {required && <span className="text-[var(--status-cancelled)] ml-1">*</span>}
    </label>
  )
}
