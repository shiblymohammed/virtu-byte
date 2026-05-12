"use client";

import { useEffect, useState } from "react";
import { useRestaurant } from "@/context/RestaurantContext";
import { apiFetch } from "@/lib/api";

import { StatsCard, Card, CardHeader, CardTitle, Button } from "@/components/ui";
import Link from "next/link";

export default function RestaurantDashboard() {
  const { restaurant, loading } = useRestaurant();

  const [stats, setStats] = useState({
    tables: 0,
    categories: 0,
    items: 0,
    orders: 0,
  });

  useEffect(() => {
    if (!restaurant?.id) return;
    fetchStats(restaurant.id);
  }, [restaurant]);

  async function fetchStats(restaurantId: string) {
    try {
      const [tablesRes, menuRes, ordersRes] = await Promise.all([
        apiFetch(`/tables/restaurant/${restaurantId}`),
        apiFetch(`/menu/restaurant/${restaurantId}`),
        apiFetch(`/orders/restaurant/${restaurantId}`),
      ]);

      const tables = await tablesRes.json();
      const categories = await menuRes.json();
      const orders = await ordersRes.json();

      const itemCount = categories.reduce(
        (total: number, cat: any) => total + cat.items.length,
        0
      );

      setStats({
        tables: tables.length,
        categories: categories.length,
        items: itemCount,
        orders: orders.length,
      });
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    }
  }

  if (loading || !restaurant) {
    return (
      <>
        <div className="loading-container">
          <div className="loading-spinner" />
          <p>Loading...</p>
          <style jsx>{`
            .loading-container {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              min-height: 400px;
              gap: 1rem;
            }
            .loading-spinner {
              width: 48px;
              height: 48px;
              border: 4px solid var(--border);
              border-top-color: var(--primary-500);
              border-radius: 50%;
              animation: spin 1s linear infinite;
            }
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `}</style>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="dashboard-content stagger-children">
        {/* Stats Grid */}
        <div className="stats-grid">
          <StatsCard
            title="Tables"
            value={stats.tables}
            icon={
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="9" y1="3" x2="9" y2="21" />
                <line x1="15" y1="3" x2="15" y2="21" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="3" y1="15" x2="21" y2="15" />
              </svg>
            }
            variant="gradient"
            color="primary"
          />
          <StatsCard
            title="Categories"
            value={stats.categories}
            icon={
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
            }
            variant="gradient"
            color="success"
          />
          <StatsCard
            title="Menu Items"
            value={stats.items}
            icon={
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            }
            variant="gradient"
            color="info"
          />
          <StatsCard
            title="Total Orders"
            value={stats.orders}
            icon={
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            }
            variant="gradient"
            color="warning"
          />
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-grid">
          <QuickActionCard
            title="Tables & QR Codes"
            description="Manage tables and generate QR codes for customers"
            href="/restaurant/tables"
            icon={
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="9" y1="3" x2="9" y2="21" />
                <line x1="15" y1="3" x2="15" y2="21" />
              </svg>
            }
            color="primary"
          />
          <QuickActionCard
            title="Menu Management"
            description="Update prices, availability, and menu items"
            href="/restaurant/menu"
            icon={
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            }
            color="success"
          />
          <QuickActionCard
            title="Kitchen Display"
            description="Real-time order tracking and kitchen operations"
            href="/restaurant/orders"
            icon={
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
              </svg>
            }
            color="warning"
          />
        </div>
      </div>

      <style jsx>{`
        .dashboard-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
        }

        .quick-actions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        @media (max-width: 768px) {
          .stats-grid,
          .quick-actions-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}

function QuickActionCard({
  title,
  description,
  href,
  icon,
  color,
}: {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  color: "primary" | "success" | "warning" | "info";
}) {
  const getGradient = () => {
    switch (color) {
      case "success":
        return "var(--gradient-success)";
      case "warning":
        return "var(--gradient-warning)";
      case "info":
        return "var(--gradient-teal)";
      default:
        return "var(--gradient-primary)";
    }
  };

  return (
    <Link href={href} className="quick-action-link">
      <Card variant="elevated" padding="lg" hover clickable>
        <div className="quick-action-content">
          <div className="quick-action-icon">{icon}</div>
          <div className="quick-action-text">
            <h3 className="quick-action-title">{title}</h3>
            <p className="quick-action-description">{description}</p>
          </div>
          <div className="quick-action-arrow">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </div>
        </div>
      </Card>
      <style jsx>{`
        .quick-action-link {
          text-decoration: none;
          display: block;
        }

        .quick-action-content {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .quick-action-icon {
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-lg);
          background: ${getGradient()};
          color: white;
          flex-shrink: 0;
          transition: transform var(--transition-base);
        }

        .quick-action-link:hover .quick-action-icon {
          transform: scale(1.1) rotate(5deg);
        }

        .quick-action-text {
          flex: 1;
        }

        .quick-action-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0 0 0.5rem 0;
        }

        .quick-action-description {
          font-size: 0.875rem;
          color: var(--foreground-secondary);
          margin: 0;
        }

        .quick-action-arrow {
          color: var(--foreground-tertiary);
          transition: transform var(--transition-base);
        }

        .quick-action-link:hover .quick-action-arrow {
          transform: translateX(4px);
        }

        @media (max-width: 640px) {
          .quick-action-content {
            flex-direction: column;
            text-align: center;
          }

          .quick-action-arrow {
            display: none;
          }
        }
      `}</style>
    </Link>
  );
}
