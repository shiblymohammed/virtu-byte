"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Card, CardHeader, CardTitle, CardContent, Button, Select, Badge } from "@/components/ui";

export default function RestaurantAdminPage() {
  const params = useParams();
  const restaurantId = params?.id as string;
  const [restaurant, setRestaurant] = useState<any>(null);
  const [admins, setAdmins] = useState<any[]>([]);
  const [selectedAdminId, setSelectedAdminId] = useState("");
  const [assigning, setAssigning] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState<any>(null);

  useEffect(() => {
    if (restaurantId) {
      fetchRestaurant();
      fetchAdmins();
    }
  }, [restaurantId]);

  async function fetchRestaurant() {
    try {
      const res = await apiFetch(`/restaurants/${restaurantId}`);
      const data = await res.json();
      setRestaurant(data);

      // Fetch current admin details if assigned
      if (data.ownerId) {
        fetchCurrentAdmin(data.ownerId);
      }
    } catch (err) {
      console.error("Failed to fetch restaurant:", err);
    }
  }

  async function fetchCurrentAdmin(adminId: string) {
    try {
      const res = await apiFetch("/auth/admins");
      const allAdmins = await res.json();
      const admin = allAdmins.find((a: any) => a.id === adminId);
      setCurrentAdmin(admin);
    } catch (err) {
      console.error("Failed to fetch current admin:", err);
    }
  }

  async function fetchAdmins() {
    try {
      const res = await apiFetch("/auth/admins");
      const data = await res.json();
      setAdmins(data);
    } catch (err) {
      console.error("Failed to fetch admins:", err);
    }
  }

  async function assignAdmin() {
    if (!selectedAdminId) return;

    try {
      setAssigning(true);
      const res = await apiFetch(`/restaurants/${restaurantId}/assign-admin`, {
        method: "PATCH",
        body: JSON.stringify({ adminId: selectedAdminId }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: "Failed to assign admin" }));
        alert(errorData.message || "Failed to assign admin");
        return;
      }

      await fetchRestaurant();
      setSelectedAdminId("");
      alert("Admin assigned successfully!");
    } catch (err: any) {
      console.error("Failed to assign admin:", err);
      alert(err.message || "Failed to assign admin");
    } finally {
      setAssigning(false);
    }
  }

  async function unassignAdmin() {
    if (!confirm("Are you sure you want to unassign the current admin?")) {
      return;
    }

    try {
      const res = await apiFetch(`/restaurants/${restaurantId}/unassign-admin`, {
        method: "PATCH",
      });

      if (!res.ok) {
        alert("Failed to unassign admin");
        return;
      }

      await fetchRestaurant();
      setCurrentAdmin(null);
      alert("Admin unassigned successfully!");
    } catch (err) {
      console.error("Failed to unassign admin:", err);
      alert("Failed to unassign admin");
    }
  }

  if (!restaurant) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <p>Loading...</p>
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
    <div className="admin-assignment-content stagger-children">
      {/* Current Admin Card */}
      <Card variant="elevated" padding="lg">
        <CardHeader>
          <CardTitle>Current Admin Assignment</CardTitle>
        </CardHeader>
        <CardContent>
          {currentAdmin ? (
            <div className="current-admin">
              <div className="admin-avatar">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <div className="admin-details">
                <h3 className="admin-email">{currentAdmin.email}</h3>
                <div className="admin-meta">
                  <Badge variant="success">Active Admin</Badge>
                  <span className="admin-id">ID: {currentAdmin.id.slice(0, 8)}...</span>
                </div>
                <div className="admin-info-grid">
                  <div className="info-item">
                    <span className="info-label">Role</span>
                    <span className="info-value">{currentAdmin.role}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Assigned Since</span>
                    <span className="info-value">
                      {new Date(restaurant.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
              {currentAdmin && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={unassignAdmin}
                >
                  Unassign Admin
                </Button>
              )}
            </div>
          ) : (
            <div className="no-admin">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
                <line x1="18" y1="8" x2="23" y2="13" />
                <line x1="23" y1="8" x2="18" y2="13" />
              </svg>
              <h3>No Admin Assigned</h3>
              <p>This restaurant currently has no administrator assigned.</p>
              <Badge variant="warning">Unassigned</Badge>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Assign/Reassign Admin Card */}
      <Card variant="elevated" padding="lg">
        <CardHeader>
          <CardTitle>
            {currentAdmin ? "Reassign Admin" : "Assign Admin"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="assign-form">
            <Select
              label="Select Administrator"
              value={selectedAdminId}
              onChange={(e) => setSelectedAdminId(e.target.value)}
              options={[
                { value: "", label: "Choose an admin..." },
                ...admins.map((admin) => ({
                  value: admin.id,
                  label: `${admin.email} (${admin.role})`,
                })),
              ]}
            />

            {selectedAdminId && (
              <div className="selected-admin-preview">
                <div className="preview-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div className="preview-text">
                  <span className="preview-label">Selected Admin:</span>
                  <span className="preview-value">
                    {admins.find((a) => a.id === selectedAdminId)?.email}
                  </span>
                </div>
              </div>
            )}

            <Button
              variant="primary"
              onClick={assignAdmin}
              loading={assigning}
              disabled={!selectedAdminId}
            >
              {currentAdmin ? "Reassign Admin" : "Assign Admin"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Available Admins List */}
      <Card variant="elevated" padding="lg">
        <CardHeader>
          <CardTitle>Available Administrators</CardTitle>
        </CardHeader>
        <CardContent>
          {admins.length === 0 ? (
            <div className="empty-state">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <h3>No Admins Available</h3>
              <p>Create restaurant admins first to assign them to restaurants.</p>
            </div>
          ) : (
            <div className="admins-grid">
              {admins.map((admin) => (
                <div
                  key={admin.id}
                  className={`admin-card ${admin.id === restaurant.ownerId ? "current" : ""}`}
                >
                  <div className="admin-card-avatar">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <div className="admin-card-info">
                    <h4 className="admin-card-email">{admin.email}</h4>
                    <div className="admin-card-meta">
                      <Badge variant={admin.id === restaurant.ownerId ? "success" : "default"}>
                        {admin.id === restaurant.ownerId ? "Current Admin" : admin.role}
                      </Badge>
                      <span className="admin-card-id">ID: {admin.id.slice(0, 8)}...</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <style jsx>{`
        .admin-assignment-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .current-admin {
          display: flex;
          gap: 1.5rem;
          padding: 1.5rem;
          border: 2px solid var(--success-500);
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, var(--success-50) 0%, var(--success-100) 100%);
        }

        [data-theme="dark"] .current-admin {
          background: linear-gradient(135deg, var(--success-900) 0%, var(--success-800) 100%);
        }

        .admin-avatar {
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-lg);
          background: var(--gradient-success);
          color: white;
          flex-shrink: 0;
        }

        .admin-details {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .admin-email {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0;
        }

        .admin-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .admin-id {
          font-size: 0.875rem;
          color: var(--foreground-secondary);
          font-family: monospace;
        }

        .admin-info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .info-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .info-label {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--foreground-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .info-value {
          font-size: 0.9375rem;
          font-weight: 600;
          color: var(--foreground);
        }

        .no-admin {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 2rem;
          text-align: center;
          gap: 1rem;
        }

        .no-admin svg {
          color: var(--warning-500);
        }

        .no-admin h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0;
        }

        .no-admin p {
          color: var(--foreground-secondary);
          margin: 0;
        }

        .assign-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .selected-admin-preview {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border-radius: var(--radius-md);
          background: var(--primary-50);
          border: 1px solid var(--primary-200);
        }

        [data-theme="dark"] .selected-admin-preview {
          background: var(--primary-900);
          border-color: var(--primary-700);
        }

        .preview-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-md);
          background: var(--gradient-primary);
          color: white;
          flex-shrink: 0;
        }

        .preview-text {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .preview-label {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--foreground-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .preview-value {
          font-size: 1rem;
          font-weight: 600;
          color: var(--foreground);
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

        .admins-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .admin-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          background: var(--surface);
          transition: all var(--transition-base);
        }

        .admin-card:hover {
          border-color: var(--border-hover);
          box-shadow: var(--shadow-md);
          transform: translateY(-2px);
        }

        .admin-card.current {
          border-color: var(--success-500);
          background: linear-gradient(135deg, var(--success-50) 0%, var(--success-100) 100%);
        }

        [data-theme="dark"] .admin-card.current {
          background: linear-gradient(135deg, var(--success-900) 0%, var(--success-800) 100%);
        }

        .admin-card-avatar {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-lg);
          background: var(--gradient-primary);
          color: white;
          flex-shrink: 0;
        }

        .admin-card.current .admin-card-avatar {
          background: var(--gradient-success);
        }

        .admin-card-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .admin-card-email {
          font-size: 1rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0;
        }

        .admin-card-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .admin-card-id {
          font-size: 0.75rem;
          color: var(--foreground-tertiary);
          font-family: monospace;
        }

        @media (max-width: 768px) {
          .current-admin {
            flex-direction: column;
            text-align: center;
          }

          .admin-avatar {
            margin: 0 auto;
          }

          .admin-info-grid {
            grid-template-columns: 1fr;
          }

          .admins-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
