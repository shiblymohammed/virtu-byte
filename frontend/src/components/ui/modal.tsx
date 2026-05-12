// components/ui/modal.tsx
// Production-ready Modal system — accessible, animated, composable
"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cn } from "./cn"

/* ─── Root Modal ─── Portal + Backdrop + Escape ─── */

export interface ModalProps {
  open: boolean
  onClose: () => void
  children: React.ReactNode
}

export function Modal({ open, onClose, children }: ModalProps) {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  // Escape key + body scroll lock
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
      className="fixed inset-0 z-[1200] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        style={{ animation: "backdropEnter 0.2s ease-out" }}
        onClick={onClose}
      />

      {/* Content wrapper */}
      <div
        className="relative z-10"
        style={{ animation: "modalEnter 0.25s ease-out" }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body
  )
}

/* ─── ModalContent ─── Size-variant container ─── */

interface ModalContentProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl" | "full"
}

const sizeMap: Record<string, string> = {
  sm: "w-full max-w-[400px]",
  md: "w-full max-w-[600px]",
  lg: "w-full max-w-[800px]",
  xl: "w-full max-w-[1000px]",
  full: "w-full max-w-[95vw]",
}

export function ModalContent({
  className,
  size = "md",
  ...props
}: ModalContentProps) {
  return (
    <div
      className={cn(
        "bg-[var(--bg-card)] border border-white/10 shadow-[var(--shadow-xl)] rounded-2xl",
        "max-h-[90vh] overflow-y-auto flex flex-col",
        sizeMap[size],
        className
      )}
      {...props}
    />
  )
}

/* ─── ModalHeader ─── Title bar with optional close button ─── */

interface ModalHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void
}

export function ModalHeader({
  className,
  onClose,
  children,
  ...props
}: ModalHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between px-6 py-5 border-b border-white/5",
        className
      )}
      {...props}
    >
      <div className="flex-1 font-semibold text-lg text-[var(--foreground)]">
        {children}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex items-center justify-center w-8 h-8 rounded-lg bg-transparent border-none text-white/40 hover:text-white hover:bg-white/10 transition-all duration-150 cursor-pointer ml-4"
          aria-label="Close"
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

/* ─── ModalBody ─── Scrollable content area ─── */

export function ModalBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex-1 px-6 py-5 overflow-y-auto", className)}
      {...props}
    />
  )
}

/* ─── ModalFooter ─── Action buttons ─── */

export function ModalFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-end gap-3 px-6 py-4 border-t border-white/5",
        className
      )}
      {...props}
    />
  )
}

// Default export for backward compatibility
export default Modal
