// components/layout/topbar.tsx
// Unified topbar — works for both Super Admin and Restaurant Admin
"use client"

import * as React from "react"
import { cn } from "@/components/ui/cn"
import SearchInput, { SearchResult } from "./search-input"
import NotificationDropdown, { Notification } from "@/components/ui/notification-dropdown"
import UserDropdown from "@/components/ui/user-dropdown"

/* ─── Types ─── */

export interface TopbarProps {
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
  onMenuClick?: () => void
  onLogout?: () => void
  className?: string
}

/* ─── Component ─── */

export default function Topbar({
  title,
  subtitle,
  actions,
  user,
  notifications = 0,
  onMenuClick,
  onLogout,
  className,
}: TopbarProps) {
  const [searchResults, setSearchResults] = React.useState<SearchResult[]>([])
  const [searchLoading, setSearchLoading] = React.useState(false)
  const [notificationsList, setNotificationsList] = React.useState<Notification[]>([])
  const [notificationsLoading, setNotificationsLoading] = React.useState(false)

  // Fetch notifications from API
  React.useEffect(() => {
    const fetchNotifications = async () => {
      setNotificationsLoading(true)
      
      try {
        // TODO: Replace with actual API endpoint when available
        const response = await fetch('/api/notifications')
        
        if (response.ok) {
          const data = await response.json()
          setNotificationsList(data.notifications || [])
        } else {
          // Fallback to empty array if API fails
          setNotificationsList([])
        }
      } catch (error) {
        // If API endpoint doesn't exist yet, use mock data for development
        console.warn('Notifications API not available, using mock data')
        
        // Mock notifications for development
        const mockNotifications: Notification[] = [
          {
            id: '1',
            type: 'success',
            title: 'New Restaurant Added',
            message: 'Sample Restaurant has been successfully added to the system.',
            timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
            read: false,
            href: '/super-admin/restaurants/1',
          },
          {
            id: '2',
            type: 'info',
            title: 'Admin Account Created',
            message: 'A new admin account has been created for John Doe.',
            timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
            read: false,
            href: '/super-admin/admins/2',
          },
          {
            id: '3',
            type: 'warning',
            title: 'System Maintenance',
            message: 'Scheduled maintenance will occur tonight at 2 AM.',
            timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
            read: true,
          },
        ]
        
        setNotificationsList(mockNotifications)
      } finally {
        setNotificationsLoading(false)
      }
    }

    fetchNotifications()
  }, [])

  // Handle mark as read
  const handleMarkAsRead = React.useCallback(async (id: string) => {
    try {
      // TODO: Replace with actual API endpoint when available
      const response = await fetch(`/api/notifications/${id}/read`, {
        method: 'PATCH',
      })
      
      if (response.ok) {
        // Update local state
        setNotificationsList(prev =>
          prev.map(notif =>
            notif.id === id ? { ...notif, read: true } : notif
          )
        )
      }
    } catch (error) {
      console.warn('Mark as read API not available, updating locally')
      // Update local state even if API fails
      setNotificationsList(prev =>
        prev.map(notif =>
          notif.id === id ? { ...notif, read: true } : notif
        )
      )
    }
  }, [])

  // Handle mark all as read
  const handleMarkAllAsRead = React.useCallback(async () => {
    try {
      // TODO: Replace with actual API endpoint when available
      const response = await fetch('/api/notifications/read-all', {
        method: 'PATCH',
      })
      
      if (response.ok) {
        // Update local state
        setNotificationsList(prev =>
          prev.map(notif => ({ ...notif, read: true }))
        )
      }
    } catch (error) {
      console.warn('Mark all as read API not available, updating locally')
      // Update local state even if API fails
      setNotificationsList(prev =>
        prev.map(notif => ({ ...notif, read: true }))
      )
    }
  }, [])

  // Handle view all notifications
  const handleViewAll = React.useCallback(() => {
    // TODO: Navigate to notifications page when available
    window.location.href = '/super-admin/notifications'
  }, [])

  // Calculate unread count
  const unreadCount = React.useMemo(
    () => notificationsList.filter(n => !n.read).length,
    [notificationsList]
  )

  // Handle search - connects to search API endpoint
  const handleSearch = React.useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    setSearchLoading(true)
    
    try {
      // TODO: Replace with actual API endpoint when available
      // For now, using mock data for demonstration
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
      
      if (response.ok) {
        const data = await response.json()
        setSearchResults(data.results || [])
      } else {
        // Fallback to empty results if API fails
        setSearchResults([])
      }
    } catch (error) {
      // If API endpoint doesn't exist yet, use mock data for development
      console.warn('Search API not available, using mock data')
      
      // Mock search results for development
      const mockResults: SearchResult[] = [
        {
          id: '1',
          type: 'restaurant' as const,
          title: 'Sample Restaurant',
          subtitle: 'Restaurant',
          href: '/super-admin/restaurants/1',
        },
        {
          id: '2',
          type: 'admin' as const,
          title: 'Sample Admin',
          subtitle: 'Admin User',
          href: '/super-admin/admins/2',
        },
      ].filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase())
      )
      
      setSearchResults(mockResults)
    } finally {
      setSearchLoading(false)
    }
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-[1050] flex items-center justify-between gap-4",
        "px-6 h-16",
        // Enhanced glassmorphism with backdrop blur
        "bg-[var(--bg-base)]/80 backdrop-blur-[16px]",
        "border-b border-white/5",
        className
      )}
    >
      {/* Left Section - Title and Subtitle */}
      <div className="flex items-center gap-4 flex-1 min-w-0">
        {/* Mobile hamburger menu button */}
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            className="hidden max-lg:flex items-center justify-center w-10 h-10 rounded-xl bg-transparent border-none text-white cursor-pointer hover:bg-white/5 transition-all duration-200"
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        )}

        {/* Title and Subtitle with improved layout */}
        {(title || subtitle) && (
          <div className="flex flex-col gap-1 min-w-0">
            {title && (
              <h1 className={cn(
                "text-lg font-bold m-0 truncate",
                // Gradient text styling for title
                "bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent"
              )}>
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-xs text-white/40 m-0 truncate">
                {subtitle}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Right Section - Actions, Search, Notifications, and User Profile */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {/* Enhanced actions area layout */}
        {actions && (
          <div className="flex items-center gap-3 max-md:hidden">
            {actions}
          </div>
        )}

        {/* Global Search Input - positioned between actions and notifications */}
        <div className="max-md:hidden">
          <SearchInput
            placeholder="Search..."
            onSearch={handleSearch}
            results={searchResults}
            loading={searchLoading}
          />
        </div>

        {/* Improved notification button with badge logic - replaced with NotificationDropdown */}
        <NotificationDropdown
          notifications={notificationsList}
          unreadCount={unreadCount}
          onMarkAsRead={handleMarkAsRead}
          onMarkAllAsRead={handleMarkAllAsRead}
          onViewAll={handleViewAll}
        />

        {/* User profile dropdown */}
        {user && user.email && (
          <UserDropdown
            user={{
              name: user.name,
              email: user.email,
              role: user.role || 'User',
              avatar: user.avatar,
            }}
            onLogout={() => {
              if (onLogout) {
                onLogout()
              } else {
                // Default logout behavior - redirect to login
                window.location.href = '/login'
              }
            }}
          >
            <div className="flex items-center gap-2.5 pl-3 border-l border-white/5 cursor-pointer hover:bg-white/5 rounded-xl p-2 transition-all duration-200">
              {/* User avatar with gradient fallback */}
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--neon-purple)] to-[var(--neon-blue)] flex items-center justify-center text-white text-sm font-semibold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
              {/* User info - hidden on mobile */}
              <div className="flex flex-col gap-0 max-lg:hidden">
                <span className="text-sm font-medium text-white leading-tight">
                  {user.name}
                </span>
                {user.role && (
                  <span className="text-[11px] text-white/40 leading-tight">
                    {user.role}
                  </span>
                )}
              </div>
            </div>
          </UserDropdown>
        )}
      </div>
    </header>
  )
}
