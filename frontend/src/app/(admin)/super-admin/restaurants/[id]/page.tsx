"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Card, CardHeader, CardTitle, CardContent, StatsCard, Badge, Button } from "@/components/ui";

export default function RestaurantOverviewPage() {
  const params = useParams();
  const restaurantId = params?.id as string;
  const [restaurant, setRestaurant] = useState<any>(null);
  const [stats, setStats] = useState({
    tables: 0,
    categories: 0,
    items: 0,
    orders: 0,
  });

  useEffect(() => {
    if (restaurantId) {
      fetchRestaurant();
      fetchStats();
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

  async function fetchStats() {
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
        (total: number, cat: any) => total + (cat.items?.length || 0),
        0
      );

      setStats({
        tables: tables.length || 0,
        categories: categories.length || 0,
        items: itemCount,
        orders: orders.length || 0,
      });
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    }
  }

  if (!restaurant) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <p>Loading restaurant...</p>
        <style jsx>{`
          .loading-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 300px;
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
    );
  }

  return (
    <div className="overview-content">
      {/* Stats Grid */}
      <div className="stats-grid stagger-children">
        <StatsCard
          title="Tables"
          value={stats.tables}
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="9" y1="3" x2="9" y2="21" />
              <line x1="15" y1="3" x2="15" y2="21" />
            </svg>
          }
          variant="gradient"
          color="primary"
        />
        <StatsCard
          title="Categories"
          value={stats.categories}
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
            </svg>
          }
          variant="gradient"
          color="warning"
        />
      </div>

      {/* Restaurant Details */}
      <Card variant="elevated" padding="lg">
        <CardHeader>
          <CardTitle>Restaurant Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Restaurant ID</span>
              <span className="detail-value">{restaurant.id}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Name</span>
              <span className="detail-value">{restaurant.name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Owner ID</span>
              <span className="detail-value">
                {restaurant.ownerId ? (
                  <Badge variant="success">{restaurant.ownerId.slice(0, 8)}...</Badge>
                ) : (
                  <Badge variant="warning">Not Assigned</Badge>
                )}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Created At</span>
              <span className="detail-value">
                {new Date(restaurant.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <style jsx>{`
        .overview-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
        }

        .details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .detail-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .detail-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--foreground-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .detail-value {
          font-size: 1rem;
          font-weight: 600;
          color: var(--foreground);
          font-family: monospace;
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }

          .details-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
