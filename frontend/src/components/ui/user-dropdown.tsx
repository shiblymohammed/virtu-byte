// components/ui/user-dropdown.tsx
// User profile dropdown using composable Dropdown primitives
"use client"

import * as React from "react"
import Badge from "./Badge"
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
} from "./dropdown"

/* ─── Types ─── */

export interface UserDropdownProps {
  user: {
    name: string
    email: string
    role: string
    avatar?: string
  }
  onLogout: () => void
  children: React.ReactNode // Trigger element
  align?: "left" | "right"
  className?: string
}

/* ─── Icons ─── */

const ProfileIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const SettingsIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" />
  </svg>
)

const HelpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
)

const LogoutIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
)

/* ─── Helper Functions ─── */

const getInitials = (name: string): string => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

/* ─── Component ─── */

export default function UserDropdown({
  user,
  onLogout,
  children,
  align = "right",
  className,
}: UserDropdownProps) {
  return (
    <Dropdown>
      <DropdownTrigger className={className}>
        {children}
      </DropdownTrigger>

      <DropdownContent align={align} width={280}>
        {/* User Info Section */}
        <div className="px-3 py-3 border-b border-white/5 mb-1">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--neon-purple)] to-[var(--neon-blue)] flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-semibold">
                  {getInitials(user.name)}
                </span>
              </div>
            )}

            {/* User Details */}
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-white m-0 mb-1 truncate">
                {user.name}
              </h4>
              <p className="text-xs text-white/60 m-0 mb-1.5 truncate">
                {user.email}
              </p>
              <Badge variant="primary" size="sm">
                {user.role}
              </Badge>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <DropdownItem
          icon={<ProfileIcon />}
          onClick={() => {
            window.location.href = "/super-admin/profile"
          }}
        >
          Profile Settings
        </DropdownItem>

        <DropdownItem
          icon={<SettingsIcon />}
          onClick={() => {
            window.location.href = "/super-admin/settings"
          }}
        >
          Account Settings
        </DropdownItem>

        <DropdownItem
          icon={<HelpIcon />}
          onClick={() => {
            window.location.href = "/help"
          }}
        >
          Help & Support
        </DropdownItem>

        <DropdownSeparator />

        {/* Logout */}
        <DropdownItem
          danger
          icon={<LogoutIcon />}
          onClick={onLogout}
        >
          Logout
        </DropdownItem>
      </DropdownContent>
    </Dropdown>
  )
}
