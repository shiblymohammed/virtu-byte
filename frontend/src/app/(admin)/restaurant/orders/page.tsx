"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { getToken } from "@/lib/auth";
import { apiFetch } from "@/lib/api";
import { useRestaurant } from "@/context/RestaurantContext";
import { Badge, Button } from "@/components/ui";
import { useOrdersWebSocket } from "@/hooks/useOrdersWebSocket";

export default function KitchenDisplayPage() {
  const { restaurant, loading } = useRestaurant();
  const [orders, setOrders] = useState<any[]>([]);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [filter, setFilter] = useState<"all" | "PENDING" | "PREPARING" | "CONFIRMED">("all");

  const lastOrderIdRef = useRef<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const token = getToken();
  const router = useRouter();

  useEffect(() => {
    audioRef.current = new Audio("/notification.mp3");
  }, []);

  function unlockAudio() {
    if (!audioUnlocked && audioRef.current) {
      audioRef.current.volume = 0;
      audioRef.current.play().then(() => {
        audioRef.current!.pause();
        audioRef.current!.currentTime = 0;
        audioRef.current!.volume = 1;
        setAudioUnlocked(true);
      });
    }
  }

  function playNotification() {
    if (!audioRef.current || !audioUnlocked) return;
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {});
  }

  async function fetchOrders(restaurantId: string) {
    try {
      const res = await apiFetch(`/orders/restaurant/${restaurantId}`);
      const data = await res.json();

      if (data.length > 0) {
        const newestOrderId = data[0].id;

        if (
          lastOrderIdRef.current &&
          newestOrderId !== lastOrderIdRef.current
        ) {
          playNotification();
        }

        lastOrderIdRef.current = newestOrderId;
      }

      setOrders(data);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    }
  }

  // WebSocket handlers
  const handleNewOrder = useCallback((order: any) => {
    console.log("New order via WebSocket:", order);
    setOrders((prev) => [order, ...prev]);
    playNotification();
  }, []);

  const handleOrderStatusUpdate = useCallback((data: { orderId: string; status: string; order: any }) => {
    console.log("Order status update via WebSocket:", data);
    setOrders((prev) =>
      prev.map((order) =>
        order.id === data.orderId ? data.order : order
      )
    );
  }, []);

  const handleOrderDeleted = useCallback((data: { orderId: string }) => {
    console.log("Order deleted via WebSocket:", data);
    setOrders((prev) => prev.filter((order) => order.id !== data.orderId));
  }, []);

  // Setup WebSocket connection
  const { isConnected } = useOrdersWebSocket({
    restaurantId: restaurant?.id || null,
    onNewOrder: handleNewOrder,
    onOrderStatusUpdate: handleOrderStatusUpdate,
    onOrderDeleted: handleOrderDeleted,
  });

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }

    if (!loading && restaurant) {
      fetchOrders(restaurant.id);
    }
  }, [token, loading, restaurant]);

  async function updateStatus(orderId: string, status: string) {
    try {
      await apiFetch(`/orders/${orderId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      if (restaurant) {
        fetchOrders(restaurant.id);
      }
    } catch (err) {
      console.error("Failed to update order status:", err);
      alert("Failed to update order status");
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <p>Loading kitchen display...</p>
        <style jsx>{`
          .loading-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            gap: 1rem;
            background: var(--background);
          }
          .loading-spinner {
            width: 64px;
            height: 64px;
            border: 4px solid var(--border);
            border-top-color: var(--success-500);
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

  if (!restaurant) {
    return (
      <div className="error-container">
        <p>No restaurant found</p>
      </div>
    );
  }

  const pending = orders.filter((o) => o.status === "PENDING");
  const preparing = orders.filter((o) => o.status === "PREPARING");
  const confirmed = orders.filter((o) => o.status === "CONFIRMED");

  const filteredOrders =
    filter === "all"
      ? orders
      : orders.filter((o) => o.status === filter);

  function getElapsedTime(createdAt: string) {
    const now = new Date();
    const created = new Date(createdAt);
    const diff = Math.floor((now.getTime() - created.getTime()) / 1000 / 60);
    return diff;
  }

  function OrderCard({ order }: any) {
    const elapsed = getElapsedTime(order.createdAt);
    const isUrgent = elapsed > 15;

    const getStatusInfo = () => {
      switch (order.status) {
        case "PENDING":
          return {
            variant: "error" as const,
            label: "New Order",
            color: "var(--error-500)",
          };
        case "PREPARING":
          return {
            variant: "warning" as const,
            label: "In Progress",
            color: "var(--warning-500)",
          };
        case "CONFIRMED":
          return {
            variant: "success" as const,
            label: "Ready",
            color: "var(--success-500)",
          };
        default:
          return {
            variant: "default" as const,
            label: order.status,
            color: "var(--foreground-tertiary)",
          };
      }
    };

    const statusInfo = getStatusInfo();

    return (
      <div className={`order-card ${isUrgent ? "urgent" : ""}`}>
        <div className="order-card-header">
          <div className="table-info">
            <div className="table-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="9" y1="3" x2="9" y2="21" />
                <line x1="15" y1="3" x2="15" y2="21" />
              </svg>
            </div>
            <div>
              <h3 className="table-number">Table {order.table.tableNumber}</h3>
              <span className="order-id">#{order.id.slice(0, 8)}</span>
            </div>
          </div>
          <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
        </div>

        <div className="order-items">
          {order.items.map((item: any) => (
            <div key={item.id} className="order-item">
              <div className="item-info">
                <span className="item-quantity">{item.quantity}×</span>
                <span className="item-name">{item.menuItem.name}</span>
              </div>
              <span className="item-price">${item.priceAtOrder.toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="order-footer">
          <div className="time-info">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span className={isUrgent ? "time-urgent" : ""}>
              {elapsed} min ago
            </span>
          </div>

          <div className="order-actions">
            {order.status === "PENDING" && (
              <Button
                size="sm"
                variant="primary"
                onClick={() => updateStatus(order.id, "PREPARING")}
              >
                Start Cooking
              </Button>
            )}
            {order.status === "PREPARING" && (
              <Button
                size="sm"
                variant="success"
                onClick={() => updateStatus(order.id, "SERVED")}
              >
                Ready to Serve
              </Button>
            )}
            {order.status === "CONFIRMED" && (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => updateStatus(order.id, "SERVED")}
              >
                Complete
              </Button>
            )}
          </div>
        </div>

        <style jsx>{`
          .order-card {
            background: var(--surface);
            border: 2px solid var(--border);
            border-radius: var(--radius-xl);
            padding: 1.5rem;
            transition: all 0.3s ease;
            animation: slideIn 0.3s ease-out;
            position: relative;
            overflow: hidden;
          }

          .order-card::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            width: 4px;
            height: 100%;
            background: ${statusInfo.color};
          }

          .order-card.urgent {
            border-color: var(--error-500);
            animation: pulse 2s ease-in-out infinite;
          }

          @keyframes pulse {
            0%,
            100% {
              box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4);
            }
            50% {
              box-shadow: 0 0 0 8px rgba(239, 68, 68, 0);
            }
          }

          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .order-card:hover {
            border-color: ${statusInfo.color};
            box-shadow: var(--shadow-lg);
            transform: translateY(-2px);
          }

          .order-card-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 1.5rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--border);
          }

          .table-info {
            display: flex;
            align-items: center;
            gap: 1rem;
          }

          .table-icon {
            width: 48px;
            height: 48px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: var(--radius-lg);
            background: linear-gradient(135deg, ${statusInfo.color} 0%, ${statusInfo.color}dd 100%);
            color: white;
          }

          .table-number {
            font-size: 1.25rem;
            font-weight: 700;
            color: var(--foreground);
            margin: 0 0 0.25rem 0;
          }

          .order-id {
            font-size: 0.75rem;
            color: var(--foreground-tertiary);
            font-family: monospace;
          }

          .order-items {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            margin-bottom: 1.5rem;
          }

          .order-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            background: var(--background-secondary);
            border-radius: var(--radius-lg);
            transition: background 0.2s ease;
          }

          .order-item:hover {
            background: var(--surface-hover);
          }

          .item-info {
            display: flex;
            align-items: center;
            gap: 0.75rem;
          }

          .item-quantity {
            font-size: 1.125rem;
            font-weight: 700;
            color: ${statusInfo.color};
            min-width: 40px;
          }

          .item-name {
            font-size: 1rem;
            font-weight: 500;
            color: var(--foreground);
          }

          .item-price {
            font-size: 0.875rem;
            font-weight: 600;
            color: var(--foreground-secondary);
          }

          .order-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 1rem;
            border-top: 1px solid var(--border);
          }

          .time-info {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.875rem;
            color: var(--foreground-secondary);
          }

          .time-urgent {
            color: var(--error-600);
            font-weight: 700;
          }

          .order-actions {
            display: flex;
            gap: 0.5rem;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="kitchen-display" onClick={unlockAudio}>
      {/* Header */}
      <header className="kitchen-header">
        <div className="header-left">
          <div className="restaurant-badge">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span>{restaurant.name}</span>
          </div>
          <h1 className="kitchen-title">Kitchen Display System</h1>
        </div>

        <div className="header-right">
          <div className="connection-status">
            <div className={`status-indicator ${isConnected ? "connected" : "disconnected"}`} />
            <span className="status-text">
              {isConnected ? "Live Updates" : "Reconnecting..."}
            </span>
          </div>
          {!audioUnlocked && (
            <Button variant="primary" onClick={unlockAudio}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
              Enable Sound
            </Button>
          )}
          <div className="stats-badges">
            <Badge variant="error" size="lg">
              {pending.length} New
            </Badge>
            <Badge variant="warning" size="lg">
              {preparing.length} Cooking
            </Badge>
            <Badge variant="success" size="lg">
              {confirmed.length} Ready
            </Badge>
          </div>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        <button
          className={`filter-tab ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All Orders ({orders.length})
        </button>
        <button
          className={`filter-tab ${filter === "PENDING" ? "active" : ""}`}
          onClick={() => setFilter("PENDING")}
        >
          New ({pending.length})
        </button>
        <button
          className={`filter-tab ${filter === "PREPARING" ? "active" : ""}`}
          onClick={() => setFilter("PREPARING")}
        >
          Cooking ({preparing.length})
        </button>
        <button
          className={`filter-tab ${filter === "CONFIRMED" ? "active" : ""}`}
          onClick={() => setFilter("CONFIRMED")}
        >
          Ready ({confirmed.length})
        </button>
      </div>

      {/* Orders Grid */}
      <div className="orders-container">
        {filteredOrders.length === 0 ? (
          <div className="empty-state">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <h3>No Orders</h3>
            <p>Waiting for new orders to come in...</p>
          </div>
        ) : (
          <div className="orders-grid">
            {filteredOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .kitchen-display {
          min-height: 100vh;
          background: var(--background);
          padding: 2rem;
        }

        .kitchen-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding: 1.5rem 2rem;
          background: var(--surface);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-md);
        }

        .header-left {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .restaurant-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: var(--gradient-success);
          color: white;
          border-radius: var(--radius-lg);
          font-size: 0.875rem;
          font-weight: 600;
          width: fit-content;
        }

        .kitchen-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--foreground);
          margin: 0;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .connection-status {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: var(--surface-hover);
          border-radius: var(--radius-lg);
          font-size: 0.875rem;
          font-weight: 600;
        }

        .status-indicator {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }

        .status-indicator.connected {
          background: var(--success-500);
        }

        .status-indicator.disconnected {
          background: var(--error-500);
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        .status-text {
          color: var(--foreground-secondary);
        }

        .stats-badges {
          display: flex;
          gap: 1rem;
        }

        .filter-tabs {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          padding: 0.5rem;
          background: var(--surface);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-sm);
        }

        .filter-tab {
          flex: 1;
          padding: 1rem 1.5rem;
          border: none;
          background: transparent;
          color: var(--foreground-secondary);
          font-weight: 600;
          font-size: 1rem;
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .filter-tab:hover {
          background: var(--surface-hover);
          color: var(--foreground);
        }

        .filter-tab.active {
          background: var(--gradient-success);
          color: white;
          box-shadow: var(--shadow-md);
        }

        .orders-container {
          min-height: 400px;
        }

        .orders-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
          gap: 1.5rem;
        }

        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 6rem 2rem;
          text-align: center;
          color: var(--foreground-tertiary);
        }

        .empty-state svg {
          margin-bottom: 1.5rem;
        }

        .empty-state h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0 0 0.5rem 0;
        }

        .empty-state p {
          font-size: 1rem;
          margin: 0;
        }

        @media (max-width: 1024px) {
          .kitchen-display {
            padding: 1rem;
          }

          .kitchen-header {
            flex-direction: column;
            gap: 1.5rem;
            align-items: stretch;
          }

          .header-right {
            flex-direction: column;
            align-items: stretch;
          }

          .stats-badges {
            justify-content: space-between;
          }

          .filter-tabs {
            flex-direction: column;
          }

          .orders-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
