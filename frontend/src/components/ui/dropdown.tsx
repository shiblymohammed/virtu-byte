// components/ui/dropdown.tsx
// SaaS-grade composable Dropdown Menu
// Accessible: outside click, escape, keyboard nav, ARIA
"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cn } from "./cn"

/* ─── Context ─── */

interface DropdownContextType {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  triggerRef: React.RefObject<HTMLButtonElement | null>
}

const DropdownContext = React.createContext<DropdownContextType | null>(null)

function useDropdownContext() {
  const ctx = React.useContext(DropdownContext)
  if (!ctx) {
    throw new Error("Dropdown components must be inside <Dropdown>")
  }
  return ctx
}

/* ─── Root ─── */

export function Dropdown({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const triggerRef = React.useRef<HTMLButtonElement>(null)

  return (
    <DropdownContext.Provider value={{ open, setOpen, triggerRef }}>
      <div className="relative inline-block">
        {children}
      </div>
    </DropdownContext.Provider>
  )
}

/* ─── Trigger ─── */

interface DropdownTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function DropdownTrigger({
  children,
  className,
  ...props
}: DropdownTriggerProps) {
  const { open, setOpen, triggerRef } = useDropdownContext()

  return (
    <button
      ref={triggerRef}
      type="button"
      aria-expanded={open}
      aria-haspopup="menu"
      onClick={() => setOpen((prev) => !prev)}
      className={cn("focus:outline-none", className)}
      {...props}
    >
      {children}
    </button>
  )
}

/* ─── Content (Portal + Positioning + Close logic) ─── */

interface DropdownContentProps {
  children: React.ReactNode
  align?: "left" | "right"
  className?: string
  width?: number
}

export function DropdownContent({
  children,
  align = "right",
  className,
  width = 200,
}: DropdownContentProps) {
  const { open, setOpen, triggerRef } = useDropdownContext()
  const contentRef = React.useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = React.useState(false)
  const [position, setPosition] = React.useState({ top: 0, left: 0 })

  React.useEffect(() => {
    setMounted(true)
  }, [])

  // Position calculation
  React.useEffect(() => {
    if (open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      const scrollY = window.scrollY
      const scrollX = window.scrollX

      setPosition({
        top: rect.bottom + scrollY + 8,
        left:
          align === "left"
            ? rect.left + scrollX
            : rect.right + scrollX - width,
      })
    }
  }, [open, align, width, triggerRef])

  // Click outside + Escape
  React.useEffect(() => {
    if (!open) return

    const handleClickOutside = (e: MouseEvent) => {
      if (
        contentRef.current &&
        !contentRef.current.contains(e.target as Node) &&
        !triggerRef.current?.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [open, setOpen, triggerRef])

  // Keyboard navigation
  React.useEffect(() => {
    if (!open || !contentRef.current) return

    const handleKeyDown = (e: KeyboardEvent) => {
      const items = contentRef.current?.querySelectorAll<HTMLButtonElement>(
        '[role="menuitem"]:not(:disabled)'
      )
      if (!items || items.length === 0) return

      const currentIndex = Array.from(items).findIndex(
        (item) => item === document.activeElement
      )

      if (e.key === "ArrowDown") {
        e.preventDefault()
        const next = currentIndex < items.length - 1 ? currentIndex + 1 : 0
        items[next].focus()
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        const prev = currentIndex > 0 ? currentIndex - 1 : items.length - 1
        items[prev].focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [open])

  // Auto-focus first item on open
  React.useEffect(() => {
    if (open && contentRef.current) {
      const firstItem = contentRef.current.querySelector<HTMLButtonElement>(
        '[role="menuitem"]:not(:disabled)'
      )
      firstItem?.focus()
    }
  }, [open])

  if (!mounted || !open) return null

  return createPortal(
    <div
      ref={contentRef}
      role="menu"
      style={{
        position: "absolute",
        top: position.top,
        left: position.left,
        width,
        zIndex: 1400,
      }}
      className={cn(
        "rounded-xl border border-white/10",
        "bg-[var(--bg-card)] backdrop-blur-xl",
        "shadow-[0_8px_32px_rgba(0,0,0,0.5)] p-1",
        className
      )}
      data-animation="dropdownIn"
    >
      <style>{`
        [data-animation="dropdownIn"] {
          animation: dropdownIn 0.15s ease-out;
        }
      `}</style>
      {children}
    </div>,
    document.body
  )
}

/* ─── Item ─── */

interface DropdownItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  danger?: boolean
  icon?: React.ReactNode
}

export function DropdownItem({
  children,
  onClick,
  danger,
  icon,
  className,
  disabled,
  ...props
}: DropdownItemProps) {
  const { setOpen } = useDropdownContext()

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e)
    setOpen(false)
  }

  return (
    <button
      role="menuitem"
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "w-full flex items-center gap-2.5 text-left px-3 py-2 rounded-lg text-sm",
        "transition-colors duration-100 border-none cursor-pointer bg-transparent",
        "focus:outline-none focus:bg-white/5",
        danger
          ? "text-[var(--status-cancelled)] hover:bg-[var(--status-cancelled)]/10"
          : "text-white/80 hover:bg-white/5 hover:text-white",
        disabled && "opacity-40 cursor-not-allowed",
        className
      )}
      {...props}
    >
      {icon && <span className="flex-shrink-0 w-4 h-4 opacity-70">{icon}</span>}
      {children}
    </button>
  )
}

/* ─── Separator ─── */

export function DropdownSeparator() {
  return <div className="my-1 h-px bg-white/10" role="separator" />
}

/* ─── Label (grouping header) ─── */

export function DropdownLabel({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "px-3 py-1.5 text-xs font-semibold text-white/40 uppercase tracking-wider",
        className
      )}
      {...props}
    />
  )
}

// Default export for backward compat
export default Dropdown

// Re-export with Menu prefix aliases for convenience
export {
  Dropdown as DropdownMenu,
  DropdownTrigger as DropdownMenuTrigger,
  DropdownContent as DropdownMenuContent,
  DropdownItem as DropdownMenuItem,
  DropdownSeparator as DropdownMenuSeparator,
  DropdownLabel as DropdownMenuLabel,
}
