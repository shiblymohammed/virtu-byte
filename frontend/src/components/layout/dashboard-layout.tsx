// components/layout/dashboard-layout.tsx
// Unified dashboard shell — wraps Sidebar + Topbar
"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Sidebar from "./sidebar"
import Topbar from "./topbar"
import { cn } from "@/components/ui/cn"

export interface DashboardLayoutProps {
  children: React.ReactNode
  variant: "super-admin" | "restaurant"
  title?: string
  subtitle?: string
  actions?: React.ReactNode
  user?: {
    name: string
    email: string
    role?: string
    avatar?: string
  }
  notifications?: number
  onLogout?: () => void
}

export default function DashboardLayout({
  children,
  variant,
  title,
  subtitle,
  actions,
  user,
  notifications,
  onLogout,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  // Auto-close mobile sidebar when route changes
  useEffect(() => {
    setSidebarOpen(false)
  }, [pathname])

  // Auto-determine title/subtitle from path if not explicitly provided
  let displayTitle = title
  let displaySubtitle = subtitle

  if (!displayTitle) {
    if (pathname.includes("/dashboard")) {
      displayTitle = "Dashboard"
      displaySubtitle = "Overview and analytics"
    } else if (pathname.includes("/restaurants")) {
      displayTitle = "Restaurants"
      displaySubtitle = "Manage your restaurant locations"
    } else if (pathname.includes("/admins")) {
      displayTitle = "Administrators"
      displaySubtitle = "Manage system access and roles"
    } else if (pathname.includes("/orders")) {
      displayTitle = "Orders"
      displaySubtitle = "Manage active and past orders"
    } else if (pathname.includes("/menu")) {
      displayTitle = "Menu Management"
      displaySubtitle = "Manage categories and items"
    } else if (pathname.includes("/tables")) {
      displayTitle = "Tables & QR Codes"
      displaySubtitle = "Manage tables and QR code generation"
    } else if (pathname.includes("/profile")) {
      displayTitle = "My Profile"
      displaySubtitle = "Manage your account settings"
    }
  }

  return (
    <>
      <div className="min-h-screen bg-[var(--bg-base)] text-[var(--foreground)]">
        {/* Sidebar - Desktop: Fixed, Mobile: Overlay */}
        <Sidebar
          variant={variant}
          user={user ? { name: user.name, role: user.role || "", avatar: user.avatar } : undefined}
          className={cn(
            // Mobile overlay behavior - show/hide based on state
            sidebarOpen ? "max-lg:translate-x-0" : "max-lg:-translate-x-full"
          )}
        />

        {/* Main content area */}
        <div className="main-content-wrapper">
          {/* Topbar - sticky within the content area */}
          <Topbar
            title={displayTitle}
            subtitle={displaySubtitle}
            actions={actions}
            user={user}
            notifications={notifications}
            onMenuClick={() => setSidebarOpen(!sidebarOpen)}
            onLogout={onLogout}
            className="sticky top-0 z-[1050]"
          />

          {/* Main content with responsive padding */}
          <main className="flex-1 p-6 max-md:p-4 space-y-6">
            {children}
          </main>
        </div>

        {/* Mobile overlay - appears when sidebar is open on mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[1050] lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          />
        )}
      </div>

      <style jsx>{`
        .main-content-wrapper {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* Desktop: content starts after sidebar */
        @media (min-width: 1024px) {
          .main-content-wrapper {
            margin-left: 256px;
          }
        }

        /* Mobile: full width */
        @media (max-width: 1023px) {
          .main-content-wrapper {
            margin-left: 0;
          }
        }
      `}</style>
    </>
  )
}
