// Example usage of NotificationDropdown component
"use client"

import * as React from "react"
import NotificationDropdown from "@/components/ui/notification-dropdown"
import type { Notification } from "@/components/ui/notification-dropdown"

export default function NotificationDropdownExample() {
  const [notifications, setNotifications] = React.useState<Notification[]>([
    {
      id: "1",
      type: "success",
      title: "Restaurant Created",
      message: "New restaurant 'Sushi Palace' has been successfully created.",
      timestamp: new Date(Date.now() - 5 * 60000), // 5 minutes ago
      read: false,
    },
    {
      id: "2",
      type: "info",
      title: "New Admin Assigned",
      message: "John Doe has been assigned as admin for 'Pizza Corner'.",
      timestamp: new Date(Date.now() - 30 * 60000), // 30 minutes ago
      read: false,
    },
    {
      id: "3",
      type: "warning",
      title: "Low Stock Alert",
      message: "Several items are running low in inventory.",
      timestamp: new Date(Date.now() - 2 * 3600000), // 2 hours ago
      read: true,
    },
    {
      id: "4",
      type: "error",
      title: "Payment Failed",
      message: "Payment processing failed for order #12345.",
      timestamp: new Date(Date.now() - 24 * 3600000), // 1 day ago
      read: true,
    },
  ])

  const unreadCount = notifications.filter((n) => !n.read).length

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const handleViewAll = () => {
    console.log("Navigate to all notifications page")
    // In real app: router.push('/notifications')
  }

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold text-white mb-4">
        NotificationDropdown Example
      </h2>
      <p className="text-white/60 mb-6">
        Click the notification bell to see the dropdown
      </p>

      <NotificationDropdown
        notifications={notifications}
        unreadCount={unreadCount}
        onMarkAsRead={handleMarkAsRead}
        onMarkAllAsRead={handleMarkAllAsRead}
        onViewAll={handleViewAll}
      />
    </div>
  )
}
