"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { getToken, getUserFromToken } from "@/lib/auth";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";

interface Restaurant {
  id: string;
  name: string;
  createdAt: string;
}

export default function SelectRestaurantPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }

    const user = getUserFromToken(token);
    if (user?.role !== "RESTAURANT_ADMIN") {
      router.push("/login");
      return;
    }

    fetchRestaurants();
  }, []);

  async function fetchRestaurants() {
    try {
      const res = await apiFetch("/restaurants/mine");
      const data = await res.json();

      if (!data || data.length === 0) {
        alert("No restaurants assigned to your account.");
        localStorage.removeItem("token");
        router.push("/login");
        return;
      }

      setRestaurants(data);
    } catch (err) {
      console.error("Failed to fetch restaurants:", err);
      alert("Failed to load restaurants");
    } finally {
      setLoading(false);
    }
  }

  function selectRestaurant(restaurantId: string) {
    localStorage.setItem("restaurantId", restaurantId);
    router.push("/restaurant/dashboard");
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <p>Loading your restaurants...</p>
        <style jsx>{`
          .loading-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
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
    <div className="select-restaurant-page">
      <div className="container">
        <div className="header">
          <h1>Select Restaurant</h1>
          <p>Choose which restaurant you want to manage</p>
        </div>

        <div className="restaurants-grid">
          {restaurants.map((restaurant) => (
            <Card
              key={restaurant.id}
              variant="elevated"
              padding="lg"
              className="restaurant-card"
              onClick={() => selectRestaurant(restaurant.id)}
            >
              <div className="restaurant-icon">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <h3>{restaurant.name}</h3>
              <p className="restaurant-date">
                Created {new Date(restaurant.createdAt).toLocaleDateString()}
              </p>
              <div className="arrow">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <style jsx>{`
        .select-restaurant-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: var(--background);
        }

        .container {
          width: 100%;
          max-width: 900px;
        }

        .header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .header h1 {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--foreground);
          margin: 0 0 0.5rem 0;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .header p {
          font-size: 1.125rem;
          color: var(--foreground-secondary);
          margin: 0;
        }

        .restaurants-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        :global(.restaurant-card) {
          cursor: pointer;
          position: relative;
          transition: all var(--transition-base);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 2rem !important;
        }

        :global(.restaurant-card:hover) {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: var(--primary);
        }

        .restaurant-icon {
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-xl);
          background: var(--gradient-primary);
          color: white;
          margin-bottom: 1.5rem;
        }

        :global(.restaurant-card) h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0 0 0.5rem 0;
        }

        .restaurant-date {
          font-size: 0.875rem;
          color: var(--foreground-secondary);
          margin: 0;
        }

        .arrow {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          color: var(--foreground-tertiary);
          transition: all var(--transition-base);
        }

        :global(.restaurant-card:hover) .arrow {
          color: var(--primary);
          transform: translateX(4px);
        }

        @media (max-width: 768px) {
          .header h1 {
            font-size: 2rem;
          }

          .restaurants-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
