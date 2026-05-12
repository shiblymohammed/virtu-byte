// components/ui/toast.tsx
// SaaS-grade Toast System — context-based, portal-rendered, auto-dismiss
"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cn } from "./cn"

/* ─── Types ─── */

type ToastType = "success" | "error" | "info" | "warning"

export interface Toast {
  id: string
  title: string
  description?: string
  type?: ToastType
}

interface ToastContextType {
  toasts: Toast[]
  addToast: (toast: Omit<Toast, "id">) => void
  removeToast: (id: string) => void
}

/* ─── Context ─── */

const ToastContext = React.createContext<ToastContextType | null>(null)

export function useToastContext() {
  const ctx = React.useContext(ToastContext)
  if (!ctx) {
    throw new Error("useToastContext must be used inside <ToastProvider>")
  }
  return ctx
}

/* ─── Provider ─── */

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([])

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const addToast = React.useCallback(
    (toast: Omit<Toast, "id">) => {
      const id = crypto.randomUUID()
      setToasts((prev) => [...prev, { ...toast, id }])

      // Auto-dismiss after 4 seconds
      setTimeout(() => {
        removeToast(id)
      }, 4000)
    },
    [removeToast]
  )

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastViewport />
    </ToastContext.Provider>
  )
}

/* ─── Viewport (portal) ─── */

function ToastViewport() {
  const { toasts } = useToastContext()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || toasts.length === 0) return null

  return createPortal(
    <div className="fixed top-6 right-6 z-[1300] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>,
    document.body
  )
}

/* ─── Individual Toast ─── */

const typeConfig: Record<
  ToastType,
  { border: string; glow: string; icon: React.ReactNode }
> = {
  success: {
    border: "border-l-[var(--neon-green)]",
    glow: "shadow-[0_0_20px_rgba(16,185,129,0.3)]",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
  error: {
    border: "border-l-[var(--status-cancelled)]",
    glow: "shadow-[0_0_20px_rgba(239,68,68,0.3)]",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="10" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
      </svg>
    ),
  },
  info: {
    border: "border-l-[var(--neon-blue)]",
    glow: "shadow-[0_0_20px_rgba(37,99,235,0.3)]",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    ),
  },
  warning: {
    border: "border-l-[var(--status-pending)]",
    glow: "shadow-[0_0_20px_rgba(245,158,11,0.3)]",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
}

function ToastItem({ toast }: { toast: Toast }) {
  const { removeToast } = useToastContext()
  const type = toast.type || "info"
  const config = typeConfig[type]

  return (
    <div
      className={cn(
        "pointer-events-auto min-w-[340px] max-w-[420px]",
        "bg-[var(--bg-card)] backdrop-blur-xl border border-white/10 border-l-4 rounded-xl",
        "p-4 text-white",
        config.border,
        config.glow
      )}
      style={{ animation: "toastIn 0.3s ease-out" }}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div
          className={cn(
            "flex-shrink-0 mt-0.5",
            type === "success" && "text-[var(--neon-green)]",
            type === "error" && "text-[var(--status-cancelled)]",
            type === "info" && "text-[var(--neon-blue)]",
            type === "warning" && "text-[var(--status-pending)]"
          )}
        >
          {config.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm">{toast.title}</div>
          {toast.description && (
            <div className="text-xs text-white/50 mt-1 leading-relaxed">
              {toast.description}
            </div>
          )}
        </div>

        {/* Close */}
        <button
          onClick={() => removeToast(toast.id)}
          className="flex-shrink-0 text-white/30 hover:text-white transition-colors bg-transparent border-none cursor-pointer p-1 -m-1"
          aria-label="Dismiss"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  )
}
