// components/ui/use-toast.ts
// Clean hook for toast usage — call toast.success(), toast.error(), etc.
"use client"

import { useToastContext } from "./toast"

export function useToast() {
  const { addToast } = useToastContext()

  return {
    success: (title: string, description?: string) =>
      addToast({ title, description, type: "success" }),

    error: (title: string, description?: string) =>
      addToast({ title, description, type: "error" }),

    info: (title: string, description?: string) =>
      addToast({ title, description, type: "info" }),

    warning: (title: string, description?: string) =>
      addToast({ title, description, type: "warning" }),
  }
}
