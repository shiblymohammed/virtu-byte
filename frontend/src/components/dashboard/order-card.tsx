"use client";

import React from "react";
import Surface from "../ui/surface";
import { Text } from "../ui/typography";
import Badge from "../ui/Badge";

export interface OrderCardProps {
  orderId: string;
  items: string[];
  table?: string;
  status: "pending" | "confirmed" | "preparing" | "served" | "cancelled";
  timestamp: string;
  amount?: number;
  onClick?: () => void;
}

export default function OrderCard({
  orderId,
  items,
  table,
  status,
  timestamp,
  amount,
  onClick,
}: OrderCardProps) {
  const getStatusVariant = () => {
    switch (status) {
      case "pending":
        return "warning";
      case "confirmed":
        return "info";
      case "preparing":
        return "warning";
      case "served":
        return "success";
      case "cancelled":
        return "error";
      default:
        return "default";
    }
  };

  const getStatusLabel = () => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <Surface
      variant="glass"
      padding="md"
      hover={!!onClick}
      onClick={onClick}
      className="order-card animate-slide-up"
    >
      <div className="order-header">
        <div className="order-info">
          <Text variant="body" size="sm" weight="semibold" className="order-id">
            #{orderId}
          </Text>
          <Text variant="tertiary" size="xs" className="order-time">
            {timestamp}
          </Text>
        </div>
        <Badge
          variant={getStatusVariant()}
          dot
          className={status === "pending" || status === "preparing" ? "animate-glow" : ""}
        >
          {getStatusLabel()}
        </Badge>
      </div>

      <div className="order-body">
        {table && (
          <div className="order-table">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
            </svg>
            <Text variant="secondary" size="sm">
              Table {table}
            </Text>
          </div>
        )}

        <div className="order-items">
          {items.slice(0, 2).map((item, index) => (
            <Text key={index} variant="secondary" size="sm" className="order-item">
              • {item}
            </Text>
          ))}
          {items.length > 2 && (
            <Text variant="tertiary" size="xs">
              +{items.length - 2} more items
            </Text>
          )}
        </div>
      </div>

      {amount !== undefined && (
        <div className="order-footer">
          <Text variant="body" size="sm" weight="semibold">
            ₹{amount.toLocaleString()}
          </Text>
        </div>
      )}

      <style jsx>{`
        .order-card {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          cursor: ${onClick ? "pointer" : "default"};
        }

        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.5rem;
        }

        .order-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .order-id {
          font-family: var(--font-mono);
        }

        .order-time {
          margin: 0;
        }

        .order-body {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .order-table {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--foreground-secondary);
        }

        .order-items {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .order-item {
          margin: 0;
        }

        .order-footer {
          padding-top: 0.75rem;
          border-top: 1px solid var(--border);
        }
      `}</style>
    </Surface>
  );
}
