"use client";

import React from "react";
import Card, { CardHeader, CardTitle, CardDescription } from "./Card";

export interface ChartCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
  loading?: boolean;
}

export default function ChartCard({
  title,
  description,
  children,
  action,
  loading = false,
}: ChartCardProps) {
  return (
    <Card variant="elevated" padding="lg" className="chart-card animate-slide-up">
      <CardHeader>
        <div className="chart-card-header">
          <div>
            <CardTitle>{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
          {action && <div className="chart-card-action">{action}</div>}
        </div>
      </CardHeader>
      <div className="chart-card-content">
        {loading ? (
          <div className="chart-loading">
            <div className="loading-spinner" />
            <p>Loading chart data...</p>
          </div>
        ) : (
          children
        )}
      </div>
      <style jsx>{`
        .chart-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
        }

        .chart-card-action {
          flex-shrink: 0;
        }

        .chart-card-content {
          margin-top: 1.5rem;
          min-height: 300px;
        }

        .chart-loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 300px;
          gap: 1rem;
          color: var(--foreground-tertiary);
        }

        .loading-spinner {
          width: 40px;
          height: 40px;
          border: 3px solid var(--border);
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
    </Card>
  );
}
