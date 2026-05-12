"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

import { Badge } from "@/components/ui";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export default function RestaurantManagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const pathname = usePathname();
  const restaurantId = params?.id as string;
  const [restaurant, setRestaurant] = useState<any>(null);

  useEffect(() => {
    if (restaurantId) {
      fetchRestaurant();
    }
  }, [restaurantId]);

  async function fetchRestaurant() {
    try {
      const res = await apiFetch(`/restaurants/${restaurantId}`);
      const data = await res.json();
      setRestaurant(data);
    } catch (err) {
      console.error("Failed to fetch restaurant:", err);
    }
  }

  const tabs = [
    {
      name: "Overview",
      href: `/super-admin/restaurants/${restaurantId}`,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      ),
    },
    {
      name: "Menu",
      href: `/super-admin/restaurants/${restaurantId}/menu`,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      name: "Tables",
      href: `/super-admin/restaurants/${restaurantId}/tables`,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="9" y1="3" x2="9" y2="21" />
          <line x1="15" y1="3" x2="15" y2="21" />
        </svg>
      ),
    },
    {
      name: "Admin",
      href: `/super-admin/restaurants/${restaurantId}/admin`,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* Restaurant status badge */}
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-lg font-bold text-white m-0">{restaurant?.name || "Restaurant Management"}</h2>
        {restaurant?.ownerId ? (
          <Badge variant="success">Admin Assigned</Badge>
        ) : (
          <Badge variant="warning">No Admin</Badge>
        )}
      </div>
      <div className="restaurant-management">
        {/* Tabs Navigation */}
        <div className="tabs-container">
          <div className="tabs">
            {tabs.map((tab) => (
              <Link
                key={tab.href}
                href={tab.href}
                className={`tab ${isActive(tab.href) ? "active" : ""}`}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Page Content */}
        <div className="content-area">{children}</div>
      </div>

      <style jsx>{`
        .restaurant-management {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .tabs-container {
          border-bottom: 1px solid var(--border);
        }

        .tabs {
          display: flex;
          gap: 0.5rem;
          overflow-x: auto;
        }

        .tab {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border-bottom: 2px solid transparent;
          color: var(--foreground-secondary);
          text-decoration: none;
          font-weight: 500;
          transition: all var(--transition-base);
          white-space: nowrap;
        }

        .tab:hover {
          color: var(--foreground);
          background: var(--surface-hover);
        }

        .tab.active {
          color: var(--primary-600);
          border-bottom-color: var(--primary-600);
        }

        [data-theme="dark"] .tab.active {
          color: var(--primary-400);
          border-bottom-color: var(--primary-400);
        }

        .tab-icon {
          display: flex;
          align-items: center;
        }

        .tab-label {
          font-size: 0.9375rem;
        }

        .content-area {
          animation: fadeIn 0.3s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .tabs {
            gap: 0.25rem;
          }

          .tab {
            padding: 0.75rem 1rem;
            font-size: 0.875rem;
          }

          .tab-label {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
