"use client";

import React, { useState } from "react";
import Card from "./Card";

export interface Column<T> {
  key: string;
  header: string;
  accessor: (row: T) => React.ReactNode;
  align?: "left" | "center" | "right";
  sortable?: boolean;
  width?: string;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  emptyState?: React.ReactNode;
  onRowClick?: (row: T) => void;
  className?: string;
}

type SortDirection = "asc" | "desc" | null;

export default function DataTable<T>({
  columns,
  data,
  loading = false,
  emptyState,
  onRowClick,
  className = "",
}: DataTableProps<T>) {
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);

  const handleSort = (columnKey: string, sortable?: boolean) => {
    if (!sortable) return;

    if (sortColumn === columnKey) {
      // Cycle through: asc -> desc -> null
      if (sortDirection === "asc") {
        setSortDirection("desc");
      } else if (sortDirection === "desc") {
        setSortColumn(null);
        setSortDirection(null);
      }
    } else {
      setSortColumn(columnKey);
      setSortDirection("asc");
    }
  };

  const sortedData = React.useMemo(() => {
    if (!sortColumn || !sortDirection) return data;

    const column = columns.find((col) => col.key === sortColumn);
    if (!column) return data;

    return [...data].sort((a, b) => {
      const aValue = column.accessor(a);
      const bValue = column.accessor(b);

      // Convert to string for comparison
      const aStr = String(aValue);
      const bStr = String(bValue);

      if (sortDirection === "asc") {
        return aStr.localeCompare(bStr);
      } else {
        return bStr.localeCompare(aStr);
      }
    });
  }, [data, sortColumn, sortDirection, columns]);

  // Loading skeleton
  if (loading) {
    return (
      <Card variant="elevated" padding="none" className={className}>
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className={`data-table-header align-${column.align || "left"}`}
                    style={{ width: column.width }}
                  >
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...Array(5)].map((_, index) => (
                <tr key={index} className="data-table-row">
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={`data-table-cell align-${column.align || "left"}`}
                    >
                      <div className="skeleton-loader" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <style jsx>{`
          .skeleton-loader {
            height: 16px;
            background: linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.04) 25%,
              rgba(255, 255, 255, 0.08) 50%,
              rgba(255, 255, 255, 0.04) 75%
            );
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
            border-radius: 4px;
          }

          @keyframes shimmer {
            0% {
              background-position: 200% 0;
            }
            100% {
              background-position: -200% 0;
            }
          }
        `}</style>
      </Card>
    );
  }

  // Empty state
  if (!loading && data.length === 0) {
    return (
      <Card variant="elevated" padding="lg" className={className}>
        {emptyState || (
          <div className="empty-state" data-testid="empty-state">
            <div className="empty-state-content">
              <svg
                className="empty-state-icon"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
              <h3 className="empty-state-title">No data available</h3>
              <p className="empty-state-description">
                There are no items to display at this time.
              </p>
            </div>
          </div>
        )}
        <style jsx>{`
          .empty-state {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 64px 32px;
          }

          .empty-state-content {
            text-align: center;
            max-width: 400px;
          }

          .empty-state-icon {
            width: 64px;
            height: 64px;
            margin: 0 auto 24px;
            color: var(--foreground-tertiary);
          }

          .empty-state-title {
            font-size: 24px;
            font-weight: 600;
            color: var(--foreground);
            margin: 0 0 8px 0;
          }

          .empty-state-description {
            font-size: 16px;
            color: var(--foreground-secondary);
            margin: 0;
          }
        `}</style>
      </Card>
    );
  }

  // Data table
  return (
    <Card variant="elevated" padding="none" className={className}>
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`data-table-header align-${column.align || "left"} ${
                    column.sortable ? "sortable" : ""
                  } ${sortColumn === column.key ? "sorted" : ""}`}
                  style={{ width: column.width }}
                  onClick={() => handleSort(column.key, column.sortable)}
                >
                  <div className="header-content">
                    <span>{column.header}</span>
                    {column.sortable && (
                      <span className="sort-indicator">
                        {sortColumn === column.key ? (
                          sortDirection === "asc" ? (
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="currentColor"
                            >
                              <path d="M8 4l-4 4h8l-4-4z" />
                            </svg>
                          ) : (
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="currentColor"
                            >
                              <path d="M8 12l4-4H4l4 4z" />
                            </svg>
                          )
                        ) : (
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="currentColor"
                            opacity="0.3"
                          >
                            <path d="M8 4l-4 4h8l-4-4z" />
                            <path d="M8 12l4-4H4l4 4z" />
                          </svg>
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`data-table-row ${onRowClick ? "clickable" : ""}`}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`data-table-cell align-${column.align || "left"}`}
                  >
                    {column.accessor(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <style jsx>{`
        .data-table-container {
          overflow-x: auto;
          width: 100%;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
        }

        /* Header Styles */
        .data-table-header {
          padding: 16px;
          font-weight: 700;
          font-size: 14px;
          color: var(--foreground-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          background: var(--bg-elevated);
          white-space: nowrap;
        }

        .data-table-header.sortable {
          cursor: pointer;
          user-select: none;
          transition: all var(--transition-base, 150ms);
        }

        .data-table-header.sortable:hover {
          color: var(--foreground);
          background: rgba(255, 255, 255, 0.02);
        }

        .data-table-header.sorted {
          color: var(--neon-purple);
        }

        .header-content {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .sort-indicator {
          display: flex;
          align-items: center;
          color: currentColor;
        }

        /* Cell Styles */
        .data-table-cell {
          padding: 12px 16px;
          font-size: 14px;
          color: var(--foreground);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          min-height: 48px;
        }

        /* Alignment */
        .align-left {
          text-align: left;
        }

        .align-center {
          text-align: center;
        }

        .align-right {
          text-align: right;
        }

        /* Row Styles */
        .data-table-row {
          transition: background-color var(--transition-base, 150ms);
        }

        .data-table-row:hover {
          background-color: rgba(255, 255, 255, 0.02);
        }

        .data-table-row.clickable {
          cursor: pointer;
        }

        .data-table-row.clickable:active {
          background-color: rgba(255, 255, 255, 0.04);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .data-table-container {
            overflow-x: scroll;
            -webkit-overflow-scrolling: touch;
          }

          .data-table-header,
          .data-table-cell {
            padding: 12px;
            font-size: 13px;
          }
        }
      `}</style>
    </Card>
  );
}
