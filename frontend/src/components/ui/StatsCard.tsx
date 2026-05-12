"use client";

import React from "react";
import Card from "./Card";

export interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: "default" | "gradient" | "glass";
  color?: "primary" | "success" | "warning" | "error" | "info";
  loading?: boolean;
}

export default function StatsCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  variant = "default",
  color = "primary",
  loading = false,
}: StatsCardProps) {
  const getGradient = () => {
    switch (color) {
      case "success":
        return "var(--gradient-success)";
      case "warning":
        return "var(--gradient-warning)";
      case "error":
        return "var(--gradient-warning)";
      case "info":
        return "var(--gradient-teal)";
      default:
        return "var(--gradient-primary)";
    }
  };

  return (
    <Card
      variant={variant === "glass" ? "glass" : "elevated"}
      padding="lg"
      hover
      className="stats-card animate-scale-in"
    >
      {loading ? (
        <div className="stats-card-content" data-testid="skeleton">
          <div className="stats-header">
            <div className="stats-info">
              <div className="skeleton skeleton-title"></div>
              <div className="skeleton skeleton-value"></div>
            </div>
            <div className="skeleton skeleton-icon"></div>
          </div>
          <div className="stats-trend">
            <div className="skeleton skeleton-trend"></div>
          </div>
        </div>
      ) : (
        <div className="stats-card-content" data-testid="content">
          <div className="stats-header">
            <div className="stats-info">
              <p className="stats-title">{title}</p>
              <h3 className="stats-value">{value}</h3>
              {subtitle && <p className="stats-subtitle">{subtitle}</p>}
            </div>
            {icon && (
              <div
                className={`stats-icon ${
                  variant === "gradient" ? "stats-icon-gradient" : ""
                }`}
              >
                {icon}
              </div>
            )}
          </div>
          {trend && (
            <div className="stats-trend">
              <span
                className={`trend-badge ${
                  trend.isPositive ? "trend-positive" : "trend-negative"
                }`}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {trend.isPositive ? (
                    <polyline points="18 15 12 9 6 15" />
                  ) : (
                    <polyline points="6 9 12 15 18 9" />
                  )}
                </svg>
                {Math.abs(trend.value)}%
              </span>
              <span className="trend-text">vs last period</span>
            </div>
          )}
        </div>
      )}
      <style jsx>{`
        .stats-card-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .stats-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
        }

        .stats-info {
          flex: 1;
        }

        .stats-title {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--foreground-secondary);
          margin: 0 0 0.5rem 0;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .stats-value {
          font-size: 2rem;
          font-weight: 700;
          color: var(--foreground);
          margin: 0;
          line-height: 1.2;
        }

        .stats-subtitle {
          font-size: 0.875rem;
          color: var(--foreground-tertiary);
          margin: 0.25rem 0 0 0;
        }

        .stats-icon {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-lg);
          background: var(--background-secondary);
          color: var(--primary-500);
          transition: all var(--transition-base);
        }

        .stats-icon-gradient {
          background: ${getGradient()};
          color: white;
          box-shadow: var(--shadow-md);
        }

        .stats-card:hover .stats-icon {
          transform: scale(1.1) rotate(5deg);
        }

        .stats-trend {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border);
        }

        .trend-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius);
          font-size: 0.875rem;
          font-weight: 600;
        }

        .trend-positive {
          background: var(--success-100);
          color: var(--success-700);
        }

        [data-theme="dark"] .trend-positive {
          background: rgba(34, 197, 94, 0.2);
          color: var(--success-500);
        }

        .trend-negative {
          background: var(--error-100);
          color: var(--error-700);
        }

        [data-theme="dark"] .trend-negative {
          background: rgba(239, 68, 68, 0.2);
          color: var(--error-500);
        }

        .trend-text {
          font-size: 0.875rem;
          color: var(--foreground-tertiary);
        }

        .skeleton {
          background: linear-gradient(
            90deg,
            var(--background-secondary) 0%,
            var(--surface-hover) 50%,
            var(--background-secondary) 100%
          );
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          border-radius: var(--radius);
        }

        @keyframes shimmer {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }

        .skeleton-title {
          width: 60%;
          height: 14px;
          margin-bottom: 0.5rem;
        }

        .skeleton-value {
          width: 80%;
          height: 32px;
        }

        .skeleton-icon {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-lg);
        }

        .skeleton-trend {
          width: 120px;
          height: 24px;
        }
      `}</style>
    </Card>
  );
}
