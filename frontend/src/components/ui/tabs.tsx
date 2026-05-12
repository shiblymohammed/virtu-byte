// components/ui/tabs.tsx
// SaaS-grade composable Tabs — controlled/uncontrolled, animated, accessible
"use client"

import * as React from "react"
import { cn } from "./cn"

/* ─── Context ─── */

interface TabsContextType {
  value: string
  setValue: (value: string) => void
}

const TabsContext = React.createContext<TabsContextType | null>(null)

function useTabsContext() {
  const ctx = React.useContext(TabsContext)
  if (!ctx) {
    throw new Error("Tabs components must be used inside <Tabs>")
  }
  return ctx
}

/* ─── Root ─── */

interface TabsProps {
  defaultValue: string
  value?: string
  onValueChange?: (value: string) => void
  children: React.ReactNode
  className?: string
}

export function Tabs({
  defaultValue,
  value: controlledValue,
  onValueChange,
  children,
  className,
}: TabsProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)

  const value = controlledValue ?? internalValue
  const setValue = React.useCallback(
    (v: string) => {
      setInternalValue(v)
      onValueChange?.(v)
    },
    [onValueChange]
  )

  return (
    <TabsContext.Provider value={{ value, setValue }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  )
}

/* ─── TabsList ─── */

export function TabsList({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 bg-[var(--bg-elevated)] rounded-xl p-1 border border-white/5",
        className
      )}
      role="tablist"
      {...props}
    />
  )
}

/* ─── TabsTrigger ─── */

interface TabsTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
  icon?: React.ReactNode
}

export function TabsTrigger({
  value,
  className,
  children,
  icon,
  ...props
}: TabsTriggerProps) {
  const { value: activeValue, setValue } = useTabsContext()
  const active = activeValue === value

  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      onClick={() => setValue(value)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          setValue(value)
        }
      }}
      className={cn(
        "relative flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg",
        "transition-all duration-200 border-none cursor-pointer",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-purple)] focus-visible:ring-offset-1 focus-visible:ring-offset-transparent",
        active
          ? "bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-blue)] text-white shadow-[0_0_16px_rgba(124,58,237,0.3)]"
          : "bg-transparent text-white/50 hover:text-white/80 hover:bg-white/5",
        className
      )}
      {...props}
    >
      {icon && <span className="w-4 h-4">{icon}</span>}
      {children}
    </button>
  )
}

/* ─── TabsContent ─── */

interface TabsContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  value: string
}

export function TabsContent({
  value,
  className,
  children,
  ...props
}: TabsContentProps) {
  const { value: activeValue } = useTabsContext()

  if (activeValue !== value) return null

  return (
    <div
      role="tabpanel"
      tabIndex={0}
      className={cn("mt-6", className)}
      style={{ animation: "tabsIn 0.2s ease-out" }}
      {...props}
    >
      {children}
    </div>
  )
}
