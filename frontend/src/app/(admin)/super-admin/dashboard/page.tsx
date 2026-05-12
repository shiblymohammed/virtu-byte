"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

import { StatsCard, Select, Badge, DateRangePicker, Button } from "@/components/ui";
import ChartCard from "@/components/ui/ChartCard";
import AnimatedChart, {
  useChartColors,
  ChartGradients,
  customTooltipStyles,
} from "@/components/charts/AnimatedChart";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

export default function SuperAdminDashboard() {
  const [range, setRange] = useState("7d");
  const [data, setData] = useState<any>(null);
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState("all");
  const [refreshing, setRefreshing] = useState(false);
  const [useCustomRange, setUseCustomRange] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [drillDownData, setDrillDownData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const colors = useChartColors();

  useEffect(() => {
    fetchRestaurants();
  }, []);

  useEffect(() => {
    if (useCustomRange && startDate && endDate) {
      fetchAnalytics(`custom&start=${startDate}&end=${endDate}`);
    } else if (!useCustomRange) {
      fetchAnalytics(range);
    }
  }, [range, selectedRestaurant, useCustomRange, startDate, endDate]);

  async function fetchRestaurants() {
    try {
      const res = await apiFetch("/restaurants");
      const json = await res.json();
      setRestaurants(Array.isArray(json) ? json : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load restaurants");
    }
  }

  async function fetchAnalytics(selectedRange: string) {
    try {
      setLoading(true);
      setError(null);
      setRefreshing(true);
      const restaurantParam =
        selectedRestaurant !== "all" ? `&restaurantId=${selectedRestaurant}` : "";
      const res = await apiFetch(
        `/analytics/super-admin?range=${selectedRange}${restaurantParam}`
      );
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
      setError("Failed to load analytics data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function handleChartClick(chartType: string, dataPoint: any) {
    setDrillDownData({ type: chartType, data: dataPoint });
  }

  function closeDrillDown() {
    setDrillDownData(null);
  }

  // Loading state
  if (loading && !data) {
    return (
      <>
        <div className="loading-container">
          <div className="loading-spinner" />
          <p>Loading analytics...</p>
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

  // Error state
  if (error && !data) {
    return (
      <>
        <div className="error-container">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <h3>Failed to Load Dashboard</h3>
          <p>{error}</p>
          <Button onClick={() => fetchAnalytics(range)}>Retry</Button>
          <style jsx>{`
            .error-container {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              min-height: 400px;
              gap: 1rem;
              color: var(--danger-500);
            }
            .error-container h3 {
              margin: 0;
              font-size: 1.25rem;
              font-weight: 600;
              color: var(--foreground);
            }
            .error-container p {
              margin: 0;
              color: var(--foreground-secondary);
            }
          `}</style>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-content">
          <div className="page-title-section">
            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">
              {selectedRestaurant !== "all"
                ? `Viewing: ${restaurants.find((r) => r.id === selectedRestaurant)?.name || "Restaurant"}`
                : "System overview and analytics"}
            </p>
          </div>
          <div className="page-actions">
            {refreshing && (
              <Badge variant="info" dot>
                Refreshing...
              </Badge>
            )}
            <Select
              value={selectedRestaurant}
              onChange={(e) => setSelectedRestaurant(e.target.value)}
              options={[
                { value: "all", label: "All Restaurants" },
                ...restaurants.map((r) => ({ value: r.id, label: r.name })),
              ]}
            />
            {!useCustomRange ? (
              <>
                <Select
                  value={range}
                  onChange={(e) => setRange(e.target.value)}
                  options={[
                    { value: "7d", label: "Last 7 Days" },
                    { value: "30d", label: "Last 30 Days" },
                    { value: "month", label: "This Month" },
                  ]}
                />
                <Button variant="secondary" onClick={() => setUseCustomRange(true)}>
                  Custom Range
                </Button>
              </>
            ) : (
              <>
                <DateRangePicker
                  startDate={startDate}
                  endDate={endDate}
                  onStartDateChange={setStartDate}
                  onEndDateChange={setEndDate}
                />
                <Button variant="secondary" onClick={() => setUseCustomRange(false)}>
                  Presets
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="dashboard-content stagger-children">
        {/* Stats Grid - 4 columns responsive */}
        <div className="stats-grid">
          <StatsCard
            title="Total Revenue"
            value={`${(data.kpis?.totalRevenue || 0).toLocaleString()}`}
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            }
            trend={{
              value: data.growth?.revenueGrowthPercent || 0,
              isPositive: (data.growth?.revenueGrowthPercent || 0) > 0,
            }}
            variant="gradient"
            color="primary"
            loading={loading}
          />
          <StatsCard
            title="Total Orders"
            value={(data.kpis?.totalOrders || 0).toLocaleString()}
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            }
            trend={{
              value: data.growth?.ordersGrowthPercent || 0,
              isPositive: (data.growth?.ordersGrowthPercent || 0) > 0,
            }}
            variant="gradient"
            color="success"
            loading={loading}
          />
          <StatsCard
            title={selectedRestaurant === "all" ? "Active Restaurants" : "Tables"}
            value={
              selectedRestaurant === "all"
                ? data.kpis?.totalRestaurants || 0
                : data.kpis?.totalTables || 0
            }
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            }
            variant="gradient"
            color="info"
            loading={loading}
          />
          <StatsCard
            title="Avg Order Value"
            value={`${(data.kpis?.avgOrderValue || 0).toFixed(2)}`}
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            }
            variant="gradient"
            color="warning"
            loading={loading}
          />
        </div>

        {/* Revenue Chart - Interactive */}
        <ChartCard
          title="Revenue Trend"
          description="Click on any point to see details"
        >
          <AnimatedChart>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart
                data={data.revenuePerDay || []}
                onClick={(e: any) => e?.activePayload && handleChartClick("revenue", e.activePayload[0].payload)}
              >
                <ChartGradients />
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} />
                <XAxis dataKey="date" stroke="var(--foreground-tertiary)" style={{ fontSize: "12px" }} />
                <YAxis stroke="var(--foreground-tertiary)" style={{ fontSize: "12px" }} />
                <Tooltip {...customTooltipStyles} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke={colors.primary}
                  fill="url(#gradientPrimary)"
                  strokeWidth={3}
                  animationDuration={1000}
                  cursor="pointer"
                />
              </AreaChart>
            </ResponsiveContainer>
          </AnimatedChart>
        </ChartCard>

        {/* Orders Chart - Interactive */}
        <ChartCard title="Orders Overview" description="Click on any bar to drill down">
          <AnimatedChart delay={100}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={data.ordersPerDay || []}
                onClick={(e: any) => e?.activePayload && handleChartClick("orders", e.activePayload[0].payload)}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} />
                <XAxis dataKey="date" stroke="var(--foreground-tertiary)" style={{ fontSize: "12px" }} />
                <YAxis stroke="var(--foreground-tertiary)" style={{ fontSize: "12px" }} />
                <Tooltip {...customTooltipStyles} />
                <Bar
                  dataKey="count"
                  fill={colors.success}
                  radius={[8, 8, 0, 0]}
                  animationDuration={1000}
                  cursor="pointer"
                />
              </BarChart>
            </ResponsiveContainer>
          </AnimatedChart>
        </ChartCard>

        {/* Restaurant Performance - Only show if viewing all */}
        {selectedRestaurant === "all" && (
          <ChartCard title="Restaurant Performance" description="Click to filter by restaurant">
            <AnimatedChart delay={200}>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={data.restaurantPerformance || []}
                  layout="vertical"
                  onClick={(e: any) => {
                    if (e?.activePayload) {
                      const restaurant = restaurants.find(
                        (r: any) => r.name === e.activePayload[0].payload.name
                      );
                      if (restaurant) setSelectedRestaurant(restaurant.id);
                    }
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} />
                  <XAxis type="number" stroke="var(--foreground-tertiary)" style={{ fontSize: "12px" }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    stroke="var(--foreground-tertiary)"
                    style={{ fontSize: "12px" }}
                    width={120}
                  />
                  <Tooltip {...customTooltipStyles} />
                  <Bar
                    dataKey="revenue"
                    radius={[0, 8, 8, 0]}
                    animationDuration={1000}
                    cursor="pointer"
                  >
                    {(data.restaurantPerformance || []).map((_: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={colors.secondary} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </AnimatedChart>
          </ChartCard>
        )}

        {/* Top Items */}
        <ChartCard title="Top Menu Items" description="Best selling items">
          <AnimatedChart delay={300}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.topItems || []} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} />
                <XAxis type="number" stroke="var(--foreground-tertiary)" style={{ fontSize: "12px" }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="var(--foreground-tertiary)"
                  style={{ fontSize: "12px" }}
                  width={120}
                />
                <Tooltip {...customTooltipStyles} />
                <Bar dataKey="count" radius={[0, 8, 8, 0]} animationDuration={1000}>
                  {(data.topItems || []).map((_: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={colors.warning} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </AnimatedChart>
        </ChartCard>

        {/* Recent Orders Table */}
        <ChartCard title="Recent Orders" description="Latest order activity">
          <div className="table-container">
            {(data.recentOrders || []).length === 0 ? (
              <div className="empty-state">
                <p>No recent orders</p>
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Restaurant</th>
                    <th>Table</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.recentOrders || []).map((order: any) => (
                    <tr key={order.id}>
                      <td>#{order.id?.slice(0, 8) || "N/A"}</td>
                      <td>{order.restaurantName || "N/A"}</td>
                      <td>{order.tableName || "N/A"}</td>
                      <td>${(order.total || 0).toFixed(2)}</td>
                      <td>
                        <Badge
                          variant={
                            order.status === "completed"
                              ? "success"
                              : order.status === "preparing"
                              ? "warning"
                              : "default"
                          }
                        >
                          {order.status || "pending"}
                        </Badge>
                      </td>
                      <td>
                        {order.createdAt ? new Date(order.createdAt).toLocaleTimeString() : "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </ChartCard>
      </div>

      {/* Drill Down Modal */}
      {drillDownData && (
        <div className="modal-overlay" onClick={closeDrillDown}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {drillDownData.type === "revenue" ? "Revenue Details" : "Orders Details"} -{" "}
                {drillDownData.data.date}
              </h3>
              <button className="close-btn" onClick={closeDrillDown}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="modal-body">
              {drillDownData.type === "revenue" ? (
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Total Revenue</span>
                    <span className="detail-value">${drillDownData.data.revenue?.toFixed(2) || 0}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Date</span>
                    <span className="detail-value">{drillDownData.data.date}</span>
                  </div>
                </div>
              ) : (
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Total Orders</span>
                    <span className="detail-value">{drillDownData.data.count || 0}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Date</span>
                    <span className="detail-value">{drillDownData.data.date}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .page-header {
          margin-bottom: 2rem;
        }

        .page-header-content {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .page-title-section {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .page-title {
          font-size: 1.875rem;
          font-weight: 700;
          margin: 0;
          background: linear-gradient(135deg, var(--neon-purple) 0%, var(--neon-cyan) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .page-subtitle {
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.6);
          margin: 0;
        }

        .page-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .dashboard-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        @media (max-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }

          .page-header-content {
            flex-direction: column;
            align-items: stretch;
          }

          .page-actions {
            flex-direction: column;
            align-items: stretch;
          }
        }

        .table-container {
          overflow-x: auto;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
        }

        .data-table th {
          background: var(--background-secondary);
          padding: 1rem;
          text-align: left;
          font-weight: 600;
          color: var(--foreground);
          border-bottom: 1px solid var(--border);
          font-size: 0.875rem;
        }

        .data-table td {
          padding: 1rem;
          border-bottom: 1px solid var(--border);
          color: var(--foreground-secondary);
          font-size: 0.875rem;
        }

        .data-table tbody tr {
          transition: background 0.2s ease;
        }

        .data-table tbody tr:hover {
          background: var(--surface-hover);
        }

        .empty-state {
          text-align: center;
          padding: 3rem;
          color: var(--foreground-tertiary);
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .modal-content {
          background: var(--surface);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-2xl);
          max-width: 600px;
          width: 90%;
          max-height: 80vh;
          overflow: auto;
          animation: slideUp 0.3s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem;
          border-bottom: 1px solid var(--border);
        }

        .modal-header h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0;
        }

        .close-btn {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: var(--surface-hover);
          border-radius: var(--radius-md);
          color: var(--foreground-secondary);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .close-btn:hover {
          background: var(--danger-100);
          color: var(--danger-600);
        }

        .modal-body {
          padding: 1.5rem;
        }

        .detail-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
        }

        .detail-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding: 1.5rem;
          background: var(--background-secondary);
          border-radius: var(--radius-lg);
        }

        .detail-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--foreground-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .detail-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--foreground);
        }
      `}</style>
    </>
  );
}
