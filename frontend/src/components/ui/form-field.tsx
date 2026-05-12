// components/ui/form-field.tsx
// Wrapper component for form fields — provides consistent spacing
import * as React from "react"
import { cn } from "./cn"

interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {}

export function FormField({ className, ...props }: FormFieldProps) {
  return (
    <div
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}
