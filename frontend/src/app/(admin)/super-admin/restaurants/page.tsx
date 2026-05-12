"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { Card, CardHeader, CardTitle, CardContent, Button, Input, Select, Badge, ImageUpload } from "@/components/ui";

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [admins, setAdmins] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [selectedAdmins, setSelectedAdmins] = useState<Record<string, string>>({});
  const [creating, setCreating] = useState(false);

  const token = getToken();
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }

    fetchRestaurants();
    fetchAdmins();
  }, []);

  async function fetchRestaurants() {
    try {
      const res = await apiFetch("/restaurants");
      const data = await res.json();
      setRestaurants(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch restaurants:", err);
      setRestaurants([]);
    }
  }

  async function fetchAdmins() {
    try {
      const res = await apiFetch("/auth/admins");
      const data = await res.json();
      setAdmins(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch admins:", err);
      setAdmins([]);
    }
  }

  async function createRestaurant() {
    if (!name) return;

    try {
      setCreating(true);
      const res = await apiFetch("/restaurants", {
        method: "POST",
        body: JSON.stringify({ 
          name,
          imageUrl: imageUrl || undefined,
        }),
      });

      if (res.ok) {
        setName("");
        setImageUrl("");
        fetchRestaurants();
      }
    } catch (err) {
      console.error("Failed to create restaurant:", err);
      alert("Failed to create restaurant");
    } finally {
      setCreating(false);
    }
  }

  async function assignAdmin(restaurantId: string) {
    const adminId = selectedAdmins[restaurantId];
    if (!adminId) return;

    try {
      await apiFetch(`/restaurants/${restaurantId}/assign-admin`, {
        method: "PATCH",
        body: JSON.stringify({ adminId }),
      });

      fetchRestaurants();
    } catch (err) {
      console.error("Failed to assign admin:", err);
      alert("Failed to assign admin");
    }
  }

  const adminOptions = admins.map((admin) => ({
    value: admin.id,
    label: admin.email,
  }));

  return (
    <>
      <div className="restaurants-content stagger-children">
        {/* Create Restaurant Card */}
        <Card variant="elevated" padding="lg">
          <CardHeader>
            <CardTitle>Create New Restaurant</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="create-form">
              <Input
                label="Restaurant Name"
                placeholder="Enter restaurant name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                }
              />
              <ImageUpload
                label="Restaurant Image (Optional)"
                value={imageUrl}
                onChange={setImageUrl}
                folder="restaurants"
                disabled={creating}
              />
              <Button
                variant="primary"
                onClick={createRestaurant}
                loading={creating}
                disabled={!name}
              >
                Create Restaurant
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Restaurants List */}
        <div className="restaurants-grid">
          {restaurants.map((restaurant) => (
            <Card
              key={restaurant.id}
              variant="elevated"
              padding="lg"
              hover
              className="restaurant-card"
            >
              {restaurant.imageUrl && (
                <img src={restaurant.imageUrl} alt={restaurant.name} className="restaurant-image" />
              )}
              <div className="restaurant-content">
                <div className="restaurant-header">
                  <div className="restaurant-info">
                    <h3 className="restaurant-name">{restaurant.name}</h3>
                    {restaurant.owner ? (
                      <div className="admin-info">
                        <Badge variant="success">Admin Assigned</Badge>
                        <span className="admin-email">{restaurant.owner.email}</span>
                      </div>
                    ) : (
                      <Badge variant="warning">No Admin</Badge>
                    )}
                  </div>
                  <Link href={`/super-admin/restaurants/${restaurant.id}`}>
                    <Button variant="primary" size="sm">
                      Manage
                    </Button>
                  </Link>
                </div>

                <div className="restaurant-actions">
                  <Select
                    label="Assign Admin"
                    options={[
                      { value: "", label: "Select admin" },
                      ...adminOptions,
                    ]}
                    value={selectedAdmins[restaurant.id] || ""}
                    onChange={(e) =>
                      setSelectedAdmins({
                        ...selectedAdmins,
                        [restaurant.id]: e.target.value,
                      })
                    }
                  />
                  <Button
                    variant="secondary"
                    onClick={() => assignAdmin(restaurant.id)}
                    disabled={!selectedAdmins[restaurant.id]}
                  >
                    Assign Admin
                  </Button>
                </div>

                {restaurant.owner && (
                  <div className="restaurant-footer">
                    <span className="admin-id">Admin ID: {restaurant.ownerId.slice(0, 8)}...</span>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <style jsx>{`
        .restaurants-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .create-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .restaurants-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 1.5rem;
        }

        :global(.restaurant-card) {
          display: flex;
          flex-direction: column;
          gap: 0;
          overflow: hidden;
          padding: 0 !important;
        }

        .restaurant-image {
          width: 100%;
          height: 180px;
          object-fit: cover;
          background: var(--surface-hover);
        }

        .restaurant-content {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .restaurant-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
        }

        .restaurant-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .restaurant-name {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0;
        }

        .admin-info {
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
        }

        .admin-email {
          font-size: 0.875rem;
          color: var(--foreground-secondary);
          font-weight: 500;
        }

        .restaurant-actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }

        .restaurant-footer {
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }

        .admin-id {
          font-size: 0.875rem;
          color: var(--foreground-tertiary);
          font-family: monospace;
        }

        @media (max-width: 768px) {
          .restaurants-grid {
            grid-template-columns: 1fr;
          }

          .restaurant-header {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
}
