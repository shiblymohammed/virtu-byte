// app/providers.tsx
// Client-side providers wrapper — ToastProvider and future providers go here
"use client"

import { ToastProvider } from "@/components/ui/toast"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      {children}
    </ToastProvider>
  )
}
