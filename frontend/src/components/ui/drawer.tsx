// components/ui/drawer.tsx
// SaaS-grade Slide Drawer — portal, animated, accessible, composable
"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cn } from "./cn"

/* ─── Root Drawer ─── */

interface DrawerProps {
  open: boolean
  onClose: () => void
  side?: "right" | "left"
  children: React.ReactNode
  width?: string
}

export function Drawer({
  open,
  onClose,
  side = "right",
  children,
  width = "500px",
}: DrawerProps) {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  // Escape + body scroll lock
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    if (open) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "auto"
    }
  }, [open, onClose])

  if (!mounted || !open) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[1200] flex"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        style={{ animation: "backdropEnter 0.2s ease-out" }}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={cn(
          "relative h-full bg-[var(--bg-card)] border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]",
          "flex flex-col",
          side === "right"
            ? "ml-auto border-l"
            : "mr-auto border-r"
        )}
        style={{
          width,
          animation:
            side === "right"
              ? "drawerInRight 0.25s ease-out"
              : "drawerInLeft 0.25s ease-out",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body
  )
}

/* ─── DrawerHeader ─── */

interface DrawerHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void
}

export function DrawerHeader({
  className,
  onClose,
  children,
  ...props
}: DrawerHeaderProps) {
  return (
    <div
      className={cn(
        "px-6 py-5 border-b border-white/5 flex items-center justify-between flex-shrink-0",
        className
      )}
      {...props}
    >
      <div className="font-semibold text-lg text-[var(--foreground)]">
        {children}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex items-center justify-center w-8 h-8 rounded-lg bg-transparent border-none text-white/40 hover:text-white hover:bg-white/10 transition-all duration-150 cursor-pointer"
          aria-label="Close drawer"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  )
}

/* ─── DrawerContent ─── */

export function DrawerContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex-1 overflow-y-auto p-6", className)}
      {...props}
    />
  )
}

/* ─── DrawerFooter ─── */

export function DrawerFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "px-6 py-4 border-t border-white/5 flex items-center justify-end gap-3 flex-shrink-0",
        className
      )}
      {...props}
    />
  )
}
