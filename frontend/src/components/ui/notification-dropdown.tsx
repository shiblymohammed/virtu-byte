// components/layout/notification-dropdown.tsx
// Notification dropdown with glassmorphism styling
"use client"

import * as React from "react"
import { cn } from "@/components/ui/cn"
import { Dropdown, DropdownTrigger, DropdownContent } from "@/components/ui/dropdown"

/* ─── Types ─── */

export interface Notification {
  id: string
  type: "info" | "success" | "warning" | "error"
  title: string
  message: string
  timestamp: Date
  read: boolean
  href?: string
}

export interface NotificationDropdownProps {
  notifications: Notification[]
  unreadCount: number
  onMarkAsRead: (id: string) => void
  onMarkAllAsRead: () => void
  onViewAll: () => void
  trigger?: React.ReactNode
  className?: string
}

/* ─── Icons ─── */

const notificationIcons = {
  info: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  ),
  success: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  warning: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  error: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  ),
}

/* ─── Helper Functions ─── */

const getTypeColor = (type: Notification["type"]) => {
  switch (type) {
    case "success":
      return "text-[var(--neon-green)]"
    case "warning":
      return "text-[var(--status-pending)]"
    case "error":
      return "text-[var(--status-cancelled)]"
    case "info":
    default:
      return "text-[var(--neon-blue)]"
  }
}

const formatTimestamp = (date: Date) => {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return "Just now"
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return date.toLocaleDateString()
}

/* ─── Component ─── */

export default function NotificationDropdown({
  notifications,
  unreadCount,
  onMarkAsRead,
  onMarkAllAsRead,
  onViewAll,
  trigger,
  className,
}: NotificationDropdownProps) {
  return (
    <Dropdown>
      {/* Trigger */}
      <DropdownTrigger
        className={cn(
          "relative flex items-center justify-center w-9 h-9 rounded-xl border-none cursor-pointer transition-all duration-200",
          unreadCount > 0
            ? "bg-white/5 text-white hover:bg-white/10"
            : "bg-transparent text-white/40 hover:bg-white/5 hover:text-white/60"
        )}
        aria-label="Notifications"
      >
        {trigger || (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            {/* Badge only displays when notifications > 0 */}
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center w-[18px] h-[18px] text-[10px] font-bold rounded-full bg-[var(--status-cancelled)] text-white min-w-[18px] px-1">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </>
        )}
      </DropdownTrigger>

      {/* Content */}
      <DropdownContent
        align="right"
        width={360}
        className={cn(
          "max-h-[480px] flex flex-col p-0",
          // Enhanced glassmorphism styling
          "bg-[rgba(11,17,32,0.98)] backdrop-blur-[24px]",
          "border-white/8",
          className
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
          <h3 className="text-sm font-semibold text-white m-0">
            Notifications
            {unreadCount > 0 && (
              <span className="ml-2 text-xs text-white/40">
                ({unreadCount} unread)
              </span>
            )}
          </h3>
          {unreadCount > 0 && (
            <button
              onClick={onMarkAllAsRead}
              className={cn(
                "text-xs font-medium px-2 py-1 rounded-lg",
                "text-[var(--neon-purple-light)] hover:text-[var(--neon-purple)]",
                "hover:bg-white/5 transition-all duration-200",
                "border-none bg-transparent cursor-pointer"
              )}
            >
              Mark all read
            </button>
          )}
        </div>

        {/* Notification List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {notifications.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/40">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </div>
              <p className="text-sm font-medium text-white/60 mb-1">No notifications</p>
              <p className="text-xs text-white/40">You're all caught up!</p>
            </div>
          ) : (
            /* Notification Items */
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={cn(
                  "px-4 py-3 border-b border-white/5 last:border-b-0",
                  "hover:bg-white/2 transition-all duration-200",
                  "cursor-pointer relative",
                  !notification.read && "bg-white/[0.02]"
                )}
                onClick={() => {
                  if (!notification.read) {
                    onMarkAsRead(notification.id)
                  }
                  if (notification.href) {
                    window.location.href = notification.href
                  }
                }}
              >
                <div className="flex items-start gap-3">
                  {/* Type Icon */}
                  <div
                    className={cn(
                      "flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0",
                      "bg-white/5",
                      getTypeColor(notification.type)
                    )}
                  >
                    {notificationIcons[notification.type]}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="text-sm font-medium text-white m-0 truncate">
                        {notification.title}
                      </h4>
                      {!notification.read && (
                        <span className="w-2 h-2 rounded-full bg-[var(--neon-purple)] flex-shrink-0 mt-1.5" />
                      )}
                    </div>
                    <p className="text-xs text-white/60 m-0 mb-1 line-clamp-2">
                      {notification.message}
                    </p>
                    <span className="text-[11px] text-white/40">
                      {formatTimestamp(notification.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {notifications.length > 0 && (
          <div className="px-4 py-3 border-t border-white/5">
            <button
              onClick={onViewAll}
              className={cn(
                "w-full text-sm font-medium py-2 rounded-lg",
                "bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-blue)]",
                "bg-clip-text text-transparent",
                "hover:from-[var(--neon-purple-light)] hover:to-[var(--neon-blue-light)]",
                "transition-all duration-200",
                "border-none bg-transparent cursor-pointer"
              )}
            >
              View All Notifications
            </button>
          </div>
        )}
      </DropdownContent>
    </Dropdown>
  )
}
