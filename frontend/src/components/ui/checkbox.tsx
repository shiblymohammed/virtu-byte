// components/ui/checkbox.tsx
// Styled checkbox with neon accent
import * as React from "react"
import { cn } from "./cn"

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export function Checkbox({ className, label, id, ...props }: CheckboxProps) {
  const checkboxId = id || `checkbox-${React.useId()}`

  return (
    <label
      htmlFor={checkboxId}
      className={cn(
        "inline-flex items-center gap-2.5 cursor-pointer select-none",
        props.disabled && "opacity-50 cursor-not-allowed",
      )}
    >
      <input
        type="checkbox"
        id={checkboxId}
        className={cn(
          "h-4 w-4 rounded border border-white/20 bg-[var(--bg-elevated)]",
          "accent-[var(--neon-purple)] cursor-pointer",
          "focus:ring-2 focus:ring-[var(--neon-purple)] focus:ring-offset-0",
          className
        )}
        {...props}
      />
      {label && (
        <span className="text-sm text-white/80">{label}</span>
      )}
    </label>
  )
}
