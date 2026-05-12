// components/layout/sidebar.tsx
// Unified sidebar — works for both Super Admin and Restaurant Admin
"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/components/ui/cn"

/* ─── Types ─── */

export interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
  badge?: string | number
  section?: "primary" | "settings"
}

export interface NavigationSection {
  id: string
  label?: string
  items: NavItem[]
}

export interface SidebarProps {
  variant: "super-admin" | "restaurant"
  user?: {
    name: string
    role: string
    avatar?: string
  }
  collapsed?: boolean
  onCollapse?: (collapsed: boolean) => void
  className?: string
}

/* ─── Icons ─── */

const icons = {
  dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  restaurants: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  admins: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  orders: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  menu: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  tables: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="9" y1="3" x2="9" y2="21" />
      <line x1="15" y1="3" x2="15" y2="21" />
    </svg>
  ),
  profile: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  logout: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
}

/* ─── Nav Items per Variant ─── */

const superAdminNav: NavigationSection[] = [
  {
    id: "primary",
    items: [
      { label: "Dashboard", href: "/super-admin/dashboard", icon: icons.dashboard, section: "primary" },
      { label: "Restaurants", href: "/super-admin/restaurants", icon: icons.restaurants, section: "primary" },
      { label: "Admins", href: "/super-admin/admins", icon: icons.admins, section: "primary" },
    ]
  },
  {
    id: "settings",
    label: "Settings",
    items: [
      { label: "Profile", href: "/super-admin/profile", icon: icons.profile, section: "settings" },
    ]
  }
]

const restaurantNav: NavigationSection[] = [
  {
    id: "primary",
    items: [
      { label: "Dashboard", href: "/restaurant/dashboard", icon: icons.dashboard, section: "primary" },
      { label: "Orders", href: "/restaurant/orders", icon: icons.orders, section: "primary" },
      { label: "Menu", href: "/restaurant/menu", icon: icons.menu, section: "primary" },
      { label: "Tables", href: "/restaurant/tables", icon: icons.tables, section: "primary" },
    ]
  },
  {
    id: "settings",
    label: "Settings",
    items: [
      { label: "Profile", href: "/restaurant/profile", icon: icons.profile, section: "settings" },
    ]
  }
]

/* ─── Component ─── */

export default function Sidebar({
  variant,
  user,
  collapsed = false,
  onCollapse,
  className,
}: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const navSections = variant === "super-admin" ? superAdminNav : restaurantNav

  // Improved active state detection logic
  const isActive = (href: string) => {
    // Exact match
    if (pathname === href) return true
    
    // Check if current path starts with href (for nested routes)
    // But exclude false positives like /super-admin matching /super-admin-settings
    if (pathname.startsWith(href + "/")) return true
    
    return false
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    router.push("/login")
  }

  const toggleCollapsed = () => {
    if (onCollapse) {
      onCollapse(!collapsed)
    }
  }

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 bottom-0 flex flex-col",
        // Enhanced glassmorphism with backdrop blur to match topbar
        "bg-[var(--bg-base)]/95 backdrop-blur-[16px]",
        "border-r border-white/5",
        "transition-all duration-[var(--motion-normal)] ease-[var(--ease-standard)]",
        collapsed ? "w-[72px]" : "w-64",
        "lg:translate-x-0",
        "max-lg:-translate-x-full",
        // Lower z-index than topbar (topbar is 1050, sidebar is 1000)
        "z-[1000]",
        className
      )}
    >
      {/* Logo */}
      <div className="p-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          {/* Logo Icon */}
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--neon-purple)] to-[var(--neon-blue)] flex-shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                fill="white"
                fillOpacity="0.9"
              />
              <path d="M2 17L12 22L22 17" stroke="white" strokeOpacity="0.6" strokeWidth="2" />
              <path d="M2 12L12 17L22 12" stroke="white" strokeOpacity="0.8" strokeWidth="2" />
            </svg>
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-bold bg-gradient-to-r from-[var(--neon-purple-light)] to-[var(--neon-blue-light)] bg-clip-text text-transparent">
                AR Restaurant
              </span>
              <span className="text-[11px] text-[var(--foreground-muted)]">
                {variant === "super-admin" ? "Super Admin" : "Restaurant Admin"}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 overflow-y-auto custom-scrollbar">
        <div className="flex flex-col gap-6">
          {navSections.map((section) => (
            <div key={section.id} className="flex flex-col gap-1">
              {/* Section Label */}
              {section.label && !collapsed && (
                <div className="px-3 py-2 text-xs font-semibold text-[var(--foreground-muted)] uppercase tracking-wider">
                  {section.label}
                </div>
              )}
              
              {/* Section Items */}
              <div className="flex flex-col gap-1">
                {section.items.map((item) => {
                  const active = isActive(item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl no-underline",
                        "transition-all duration-[var(--motion-normal)] ease-[var(--ease-standard)]",
                        active
                          ? "bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-blue)] text-white shadow-[0_0_16px_rgba(124,58,237,0.3)]"
                          : "text-[var(--foreground-secondary)] hover:text-[var(--foreground)] hover:bg-[var(--bg-glass-hover)]",
                        collapsed && "justify-center px-2"
                      )}
                    >
                      <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                        {item.icon}
                      </span>
                      {!collapsed && (
                        <span className="flex-1 text-sm font-medium">{item.label}</span>
                      )}
                      {!collapsed && item.badge && (
                        <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-[var(--bg-glass-active)] text-[var(--foreground-secondary)]">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* Footer — Collapse Toggle, Logout + User */}
      <div className="p-3 border-t border-white/5 space-y-2">
        {/* Collapse Toggle Button */}
        <button
          onClick={toggleCollapsed}
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl w-full",
            "text-[var(--foreground-tertiary)] hover:text-[var(--foreground)] hover:bg-[var(--bg-glass-hover)]",
            "transition-all duration-[var(--motion-normal)] border-none bg-transparent cursor-pointer",
            collapsed && "justify-center px-2"
          )}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {collapsed ? (
                <path d="M9 18l6-6-6-6" />
              ) : (
                <path d="M15 18l-6-6 6-6" />
              )}
            </svg>
          </span>
          {!collapsed && <span className="text-sm font-medium">Collapse</span>}
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl w-full",
            "text-[var(--foreground-tertiary)] hover:text-[var(--status-cancelled)] hover:bg-[rgba(239,68,68,0.08)]",
            "transition-all duration-[var(--motion-normal)] border-none bg-transparent cursor-pointer",
            collapsed && "justify-center px-2"
          )}
          aria-label="Logout"
        >
          <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
            {icons.logout}
          </span>
          {!collapsed && <span className="text-sm font-medium">Logout</span>}
        </button>

        {/* User card */}
        {user && !collapsed && (
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-white/5">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--neon-purple)] to-[var(--neon-blue)] flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-medium text-[var(--foreground)] truncate">
                {user.name}
              </span>
              <span className="text-[11px] text-[var(--foreground-muted)] truncate">
                {user.role}
              </span>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
