// components/ui/user-dropdown-example.tsx
// Example usage of UserDropdown component
"use client"

import * as React from "react"
import UserDropdown from "./user-dropdown"

export default function UserDropdownExample() {
  const mockUser = {
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Super Admin",
    avatar: undefined, // Will show gradient with initials
  }

  const handleLogout = () => {
    console.log("Logging out...")
    // Add your logout logic here
  }

  return (
    <div className="p-8 flex items-center justify-center min-h-screen bg-[var(--bg-base)]">
      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">
            User Dropdown Example
          </h2>
          <p className="text-sm text-white/60 mb-6">
            Click the user profile to open the dropdown menu
          </p>

          {/* Example 1: With Avatar Image */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-white/80 mb-3">
              With Avatar Image
            </h3>
            <UserDropdown
              user={{
                ...mockUser,
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
              }}
              onLogout={handleLogout}
            >
              <div className="flex items-center gap-2.5 pl-3 border-l border-white/5 cursor-pointer hover:bg-white/5 rounded-xl p-2 transition-all duration-200">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=John"
                  alt="John Doe"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-white">John Doe</p>
                  <p className="text-xs text-white/40">Super Admin</p>
                </div>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-white/40"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </UserDropdown>
          </div>

          {/* Example 2: Without Avatar (Shows Initials) */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-white/80 mb-3">
              Without Avatar (Gradient with Initials)
            </h3>
            <UserDropdown user={mockUser} onLogout={handleLogout}>
              <div className="flex items-center gap-2.5 pl-3 border-l border-white/5 cursor-pointer hover:bg-white/5 rounded-xl p-2 transition-all duration-200">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--neon-purple)] to-[var(--neon-blue)] flex items-center justify-center">
                  <span className="text-white text-xs font-semibold">JD</span>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-white">John Doe</p>
                  <p className="text-xs text-white/40">Super Admin</p>
                </div>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-white/40"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </UserDropdown>
          </div>

          {/* Example 3: Simple Icon Button */}
          <div>
            <h3 className="text-sm font-medium text-white/80 mb-3">
              Simple Icon Button
            </h3>
            <UserDropdown user={mockUser} onLogout={handleLogout}>
              <button className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--neon-purple)] to-[var(--neon-blue)] flex items-center justify-center hover:opacity-90 transition-opacity">
                <span className="text-white text-sm font-semibold">JD</span>
              </button>
            </UserDropdown>
          </div>
        </div>

        {/* Usage Instructions */}
        <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
          <h3 className="text-sm font-semibold text-white mb-2">
            Usage Instructions
          </h3>
          <ul className="text-xs text-white/60 space-y-1 list-disc list-inside">
            <li>Pass user data (name, email, role, optional avatar)</li>
            <li>Provide onLogout callback function</li>
            <li>Wrap any trigger element as children</li>
            <li>Dropdown handles positioning, click outside, keyboard nav</li>
            <li>Menu items navigate to profile, settings, and help pages</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
