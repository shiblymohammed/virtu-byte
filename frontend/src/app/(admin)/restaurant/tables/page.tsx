"use client";

import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { useRouter } from "next/navigation";
import { getToken } from "@/lib/auth";
import { apiFetch } from "@/lib/api";
import { useRestaurant } from "@/context/RestaurantContext";

import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from "@/components/ui";

export default function TablesPage() {
  const { restaurant, loading } = useRestaurant();
  const [tables, setTables] = useState<any[]>([]);
  const token = getToken();
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }

    if (!restaurant?.id) return;
    fetchTables(restaurant.id);
  }, [restaurant, token]);

  async function fetchTables(restaurantId: string) {
    try {
      const res = await apiFetch(`/tables/restaurant/${restaurantId}`);
      const data = await res.json();
      setTables(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch tables:", err);
      setTables([]);
    }
  }

  function downloadQR(tableNumber: string, qrCode: string) {
    const canvas = document.getElementById(`qr-${qrCode}`) as HTMLCanvasElement;
    if (canvas) {
      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `table-${tableNumber}-qr.png`;
      link.href = url;
      link.click();
    }
  }

  if (loading || !restaurant) {
    return (
      <>
        <div className="loading-container">
          <div className="loading-spinner" />
          <p>Loading tables...</p>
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
      <div className="tables-content">
        {tables.length === 0 ? (
          <Card variant="elevated" padding="lg">
            <div className="empty-state">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="9" y1="3" x2="9" y2="21" />
                <line x1="15" y1="3" x2="15" y2="21" />
              </svg>
              <h3>No Tables Assigned</h3>
              <p>Contact your administrator to set up tables for your restaurant.</p>
            </div>
          </Card>
        ) : (
          <div className="tables-grid stagger-children">
            {tables.map((table) => {
              const qrUrl = `${process.env.NEXT_PUBLIC_FRONTEND_URL}/menu/${table.qrCode}`;

              return (
                <Card
                  key={table.id}
                  variant="elevated"
                  padding="lg"
                  hover
                  className="table-card"
                >
                  <CardHeader>
                    <div className="table-header">
                      <CardTitle>Table {table.tableNumber}</CardTitle>
                      <Badge variant="success">Active</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="qr-container">
                      <div className="qr-wrapper">
                        <QRCodeCanvas
                          id={`qr-${table.qrCode}`}
                          value={qrUrl}
                          size={200}
                          level="H"
                          includeMargin={true}
                        />
                      </div>
                      <div className="qr-info">
                        <p className="qr-code">QR Code: {table.qrCode}</p>
                        <p className="qr-url">{qrUrl}</p>
                      </div>
                      <Button
                        variant="primary"
                        onClick={() => downloadQR(table.tableNumber, table.qrCode)}
                        icon={
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                          </svg>
                        }
                      >
                        Download QR Code
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <style jsx>{`
        .tables-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 2rem;
          text-align: center;
          gap: 1rem;
        }

        .empty-state svg {
          color: var(--foreground-tertiary);
        }

        .empty-state h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0;
        }

        .empty-state p {
          color: var(--foreground-secondary);
          margin: 0;
        }

        .tables-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
        }

        .table-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .qr-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .qr-wrapper {
          padding: 1rem;
          background: white;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
        }

        .qr-info {
          width: 100%;
          text-align: center;
        }

        .qr-code {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0 0 0.5rem 0;
        }

        .qr-url {
          font-size: 0.75rem;
          color: var(--foreground-tertiary);
          word-break: break-all;
          margin: 0;
        }

        @media (max-width: 768px) {
          .tables-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
