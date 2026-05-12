"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { useRouter } from "next/navigation";

import { Card, CardHeader, CardTitle, CardContent, Button, Input, Badge, ImageUpload } from "@/components/ui";

type AdminType = 'SUPER_ADMIN' | 'RESTAURANT_ADMIN';

interface Admin {
  id: string;
  email: string;
  username?: string;
  profilePicture?: string;
  role: AdminType;
  createdAt: string;
}

export default function SuperAdminAdminsPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [profilePicture, setProfilePicture] = useState("");
  const [adminType, setAdminType] = useState<AdminType>('RESTAURANT_ADMIN');
  const [creating, setCreating] = useState(false);
  const [filterRole, setFilterRole] = useState<'ALL' | AdminType>('ALL');
  const [deletingAdminId, setDeletingAdminId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const token = getToken();
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }

    fetchAdmins();
  }, []);

  async function fetchAdmins() {
    try {
      const res = await apiFetch("/users/admins");

      if (!res.ok) {
        console.error("Failed to fetch admins");
        return;
      }

      const data = await res.json();
      setAdmins(data);
    } catch (err) {
      console.error("Failed to fetch admins:", err);
    }
  }

  async function createAdmin() {
    if (!email || !password) return;

    try {
      setCreating(true);
      const endpoint = adminType === 'SUPER_ADMIN' 
        ? '/users/super-admin' 
        : '/users/restaurant-admin';
      
      const res = await apiFetch(endpoint, {
        method: "POST",
        body: JSON.stringify({ 
          email, 
          password, 
          username: username || undefined,
          profilePicture: profilePicture || undefined,
        }),
      });

      if (!res.ok) {
        const error = await res.text();
        console.error("Failed to create admin:", error);
        alert("Failed to create admin");
        return;
      }

      setEmail("");
      setPassword("");
      setUsername("");
      setProfilePicture("");
      fetchAdmins();
    } catch (err) {
      console.error("Failed to create admin:", err);
      alert("Failed to create admin");
    } finally {
      setCreating(false);
    }
  }

  function confirmDeleteAdmin(adminId: string) {
    setDeletingAdminId(adminId);
    setShowDeleteModal(true);
  }

  async function deleteAdmin() {
    if (!deletingAdminId) return;

    try {
      const token = getToken();
      
      if (!token) {
        alert("No authentication token found. Please log in again.");
        window.location.href = "/login";
        return;
      }

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${deletingAdminId}`, {
        method: "DELETE",
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (res.status === 401) {
        alert("Session expired or invalid. Please log in again.");
        localStorage.removeItem("token");
        localStorage.removeItem("restaurantId");
        window.location.href = "/login";
        return;
      }

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Failed to delete admin:", errorText);
        alert(`Failed to delete admin: ${errorText}`);
        return;
      }

      setShowDeleteModal(false);
      setDeletingAdminId(null);
      fetchAdmins();
    } catch (err) {
      console.error("Failed to delete admin:", err);
      alert("Failed to delete admin. Please try again.");
    }
  }

  const filteredAdmins = filterRole === 'ALL' 
    ? admins 
    : admins.filter(admin => admin.role === filterRole);

  const superAdminCount = admins.filter(a => a.role === 'SUPER_ADMIN').length;
  const restaurantAdminCount = admins.filter(a => a.role === 'RESTAURANT_ADMIN').length;

  return (
    <>
      <div className="admins-content stagger-children">
        {/* Create Admin Card */}
        <Card variant="elevated" padding="lg">
          <CardHeader>
            <CardTitle>Create New Admin</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="create-form">
              {/* Admin Type Selector */}
              <div className="admin-type-selector">
                <button
                  className={`type-button ${adminType === 'RESTAURANT_ADMIN' ? 'active' : ''}`}
                  onClick={() => setAdminType('RESTAURANT_ADMIN')}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                  Restaurant Admin
                </button>
                <button
                  className={`type-button ${adminType === 'SUPER_ADMIN' ? 'active' : ''}`}
                  onClick={() => setAdminType('SUPER_ADMIN')}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  Super Admin
                </button>
              </div>

              <div className="form-row">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  icon={
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  }
                />
                <Input
                  label="Password"
                  type="password"
                  placeholder="Enter secure password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  }
                />
              </div>

              <div className="form-row">
                <Input
                  label="Username (Optional)"
                  type="text"
                  placeholder="johndoe"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  icon={
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  }
                />
                <ImageUpload
                  label="Profile Picture (Optional)"
                  value={profilePicture}
                  onChange={setProfilePicture}
                  folder="profile"
                  disabled={creating}
                />
              </div>

              <Button
                variant="primary"
                onClick={createAdmin}
                loading={creating}
                disabled={!email || !password}
              >
                Create {adminType === 'SUPER_ADMIN' ? 'Super Admin' : 'Restaurant Admin'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Admins List */}
        <Card variant="elevated" padding="lg">
          <CardHeader>
            <CardTitle>Existing Admins</CardTitle>
            <div className="filter-buttons">
              <button
                className={`filter-btn ${filterRole === 'ALL' ? 'active' : ''}`}
                onClick={() => setFilterRole('ALL')}
              >
                All ({admins.length})
              </button>
              <button
                className={`filter-btn ${filterRole === 'SUPER_ADMIN' ? 'active' : ''}`}
                onClick={() => setFilterRole('SUPER_ADMIN')}
              >
                Super Admins ({superAdminCount})
              </button>
              <button
                className={`filter-btn ${filterRole === 'RESTAURANT_ADMIN' ? 'active' : ''}`}
                onClick={() => setFilterRole('RESTAURANT_ADMIN')}
              >
                Restaurant Admins ({restaurantAdminCount})
              </button>
            </div>
          </CardHeader>
          <CardContent>
            {filteredAdmins.length === 0 ? (
              <div className="empty-state">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <h3>No Admins Yet</h3>
                <p>Create your first admin to get started.</p>
              </div>
            ) : (
              <div className="admins-grid">
                {filteredAdmins.map((admin) => (
                  <div key={admin.id} className="admin-card">
                    <div className="admin-avatar">
                      {admin.profilePicture ? (
                        <img src={admin.profilePicture} alt={admin.username || admin.email} />
                      ) : (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      )}
                    </div>
                    <div className="admin-info">
                      <h4 className="admin-name">
                        {admin.username || admin.email}
                      </h4>
                      {admin.username && (
                        <p className="admin-email">{admin.email}</p>
                      )}
                      <div className="admin-meta">
                        <Badge variant={admin.role === 'SUPER_ADMIN' ? 'success' : 'primary'}>
                          {admin.role === 'SUPER_ADMIN' ? 'Super Admin' : 'Restaurant Admin'}
                        </Badge>
                        <span className="admin-id">ID: {admin.id.slice(0, 8)}...</span>
                      </div>
                    </div>
                    <button
                      className="delete-admin-btn"
                      onClick={() => confirmDeleteAdmin(admin.id)}
                      title="Delete admin"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        <line x1="10" y1="11" x2="10" y2="17" />
                        <line x1="14" y1="11" x2="14" y2="17" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <style jsx>{`
        .admins-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .create-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .admin-type-selector {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 0.5rem;
        }

        .type-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 1rem;
          border: 2px solid var(--border);
          border-radius: var(--radius-lg);
          background: var(--surface);
          color: var(--foreground-secondary);
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-base);
        }

        .type-button:hover {
          border-color: var(--border-hover);
          background: var(--surface-hover);
        }

        .type-button.active {
          border-color: var(--primary);
          background: var(--primary-light);
          color: var(--primary);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          align-items: start;
        }

        .filter-buttons {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: 0.5rem 1rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          background: var(--surface);
          color: var(--foreground-secondary);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-base);
        }

        .filter-btn:hover {
          border-color: var(--border-hover);
          background: var(--surface-hover);
        }

        .filter-btn.active {
          border-color: var(--primary);
          background: var(--primary-light);
          color: var(--primary);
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
          position: relative;
        }

        .admin-card:hover {
          border-color: var(--border-hover);
          box-shadow: var(--shadow-md);
        }

        .admin-card:hover .delete-admin-btn {
          opacity: 1;
        }

        .admin-avatar {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-lg);
          background: var(--gradient-primary);
          color: white;
          flex-shrink: 0;
          overflow: hidden;
        }

        .admin-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .admin-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .admin-name {
          font-size: 1rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0;
        }

        .admin-email {
          font-size: 0.875rem;
          color: var(--foreground-secondary);
          margin: 0;
        }

        .admin-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .admin-id {
          font-size: 0.75rem;
          color: var(--foreground-tertiary);
          font-family: monospace;
        }

        .delete-admin-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: var(--radius-md);
          background: var(--danger-100);
          color: var(--danger-600);
          cursor: pointer;
          transition: all var(--transition-base);
          opacity: 0;
        }

        .delete-admin-btn:hover {
          background: var(--danger-200);
          color: var(--danger-700);
          transform: scale(1.1);
        }

        [data-theme="dark"] .delete-admin-btn {
          background: rgba(239, 68, 68, 0.2);
          color: var(--danger-400);
        }

        [data-theme="dark"] .delete-admin-btn:hover {
          background: rgba(239, 68, 68, 0.3);
          color: var(--danger-300);
        }

        @media (max-width: 768px) {
          .admin-type-selector {
            grid-template-columns: 1fr;
          }

          .form-row {
            grid-template-columns: 1fr;
          }

          .admins-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            animation: 'fadeIn 0.2s ease'
          }}
          onClick={() => setShowDeleteModal(false)}
        >
          <div 
            style={{
              background: 'var(--surface)',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-2xl)',
              padding: '2rem',
              maxWidth: '450px',
              width: '90%',
              textAlign: 'center',
              animation: 'slideUp 0.3s ease'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto 1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '50%',
              background: 'var(--danger-100)',
              color: 'var(--danger-600)'
            }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                <line x1="10" y1="11" x2="10" y2="17" />
                <line x1="14" y1="11" x2="14" y2="17" />
              </svg>
            </div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              color: 'var(--foreground)',
              margin: '0 0 0.5rem'
            }}>Delete Admin</h3>
            <p style={{
              fontSize: '1rem',
              color: 'var(--foreground-secondary)',
              margin: '0 0 2rem',
              lineHeight: 1.6
            }}>
              Are you sure you want to delete this admin? This action cannot be undone.
              {deletingAdminId && admins.find(a => a.id === deletingAdminId)?.role === 'RESTAURANT_ADMIN' && (
                <span style={{
                  color: 'var(--warning-600)',
                  fontWeight: 500,
                  display: 'block',
                  marginTop: '1rem'
                }}>
                  Any restaurants assigned to this admin will be unassigned.
                </span>
              )}
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                style={{
                  flex: 1,
                  padding: '0.875rem 1.5rem',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  fontWeight: 600,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  background: 'var(--surface-hover)',
                  color: 'var(--foreground)',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>
              <button 
                style={{
                  flex: 1,
                  padding: '0.875rem 1.5rem',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  fontWeight: 600,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  background: 'var(--gradient-danger)',
                  color: 'white',
                  boxShadow: 'var(--shadow-md)',
                  transition: 'all 0.3s ease'
                }}
                onClick={deleteAdmin}
              >
                Delete Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
