"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useRestaurant } from "@/context/RestaurantContext";

import { Card, CardHeader, CardTitle, CardContent, Button, Badge, Input } from "@/components/ui";

export default function RestaurantMenuPage() {
  const { restaurant, loading } = useRestaurant();
  const [categories, setCategories] = useState<any[]>([]);
  const [editingItem, setEditingItem] = useState<any>(null);

  useEffect(() => {
    if (!restaurant?.id) return;
    fetchCategories(restaurant.id);
  }, [restaurant]);

  async function fetchCategories(restaurantId: string) {
    try {
      const res = await apiFetch(`/menu/restaurant/${restaurantId}`);
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
      setCategories([]);
    }
  }

  async function updatePrice(itemId: string, price: number) {
    try {
      await apiFetch(`/menu/items/${itemId}/price`, {
        method: "PATCH",
        body: JSON.stringify({ price }),
      });
      if (restaurant?.id) {
        fetchCategories(restaurant.id);
      }
      setEditingItem(null);
    } catch (err) {
      console.error("Failed to update price:", err);
      alert("Failed to update price");
    }
  }

  async function toggleAvailability(itemId: string, isAvailable: boolean) {
    try {
      await apiFetch(`/menu/items/${itemId}/availability`, {
        method: "PATCH",
        body: JSON.stringify({ isAvailable }),
      });
      if (restaurant?.id) {
        fetchCategories(restaurant.id);
      }
    } catch (err) {
      console.error("Failed to update availability:", err);
      alert("Failed to update availability");
    }
  }

  if (loading || !restaurant) {
    return (
      <>
        <div className="loading-container">
          <div className="loading-spinner" />
          <p>Loading menu...</p>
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
      <div className="menu-content stagger-children">
        {categories.map((category) => (
          <Card key={category.id} variant="elevated" padding="lg" className="animate-slide-up">
            <CardHeader>
              <CardTitle>{category.name}</CardTitle>
            </CardHeader>
            <CardContent>
              {category.items.length === 0 ? (
                <p className="empty-state">No items in this category</p>
              ) : (
                <div className="items-grid">
                  {category.items.map((item: any) => (
                    <div key={item.id} className="menu-item">
                      {editingItem?.id === item.id ? (
                        <div className="edit-form">
                          <Input
                            label="Price"
                            type="number"
                            step="0.01"
                            value={editingItem.price}
                            onChange={(e) =>
                              setEditingItem({
                                ...editingItem,
                                price: parseFloat(e.target.value),
                              })
                            }
                          />
                          <div className="form-actions">
                            <Button
                              size="sm"
                              variant="primary"
                              onClick={() =>
                                updatePrice(item.id, editingItem.price)
                              }
                            >
                              Save
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setEditingItem(null)}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="item-header">
                            <h4 className="item-name">{item.name}</h4>
                            <Badge
                              variant={item.isAvailable ? "success" : "error"}
                            >
                              {item.isAvailable ? "Available" : "Unavailable"}
                            </Badge>
                          </div>
                          {item.arModelUrl && (
                            <p className="item-model">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                              </svg>
                              3D Model Available
                            </p>
                          )}
                          <div className="item-footer">
                            <span className="item-price">${item.price.toFixed(2)}</span>
                            <div className="item-actions">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingItem(item)}
                              >
                                Edit Price
                              </Button>
                              <Button
                                size="sm"
                                variant={item.isAvailable ? "ghost" : "success"}
                                onClick={() =>
                                  toggleAvailability(item.id, !item.isAvailable)
                                }
                              >
                                {item.isAvailable ? "Disable" : "Enable"}
                              </Button>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <style jsx>{`
        .menu-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .empty-state {
          text-align: center;
          color: var(--foreground-tertiary);
          padding: 2rem;
        }

        .items-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .menu-item {
          padding: 1.5rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          background: var(--surface);
          transition: all var(--transition-base);
        }

        .menu-item:hover {
          border-color: var(--border-hover);
          box-shadow: var(--shadow-md);
        }

        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 0.75rem;
        }

        .item-name {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0;
        }

        .item-model {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          color: var(--accent-600);
          margin: 0 0 1rem 0;
        }

        .item-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }

        .item-price {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--primary-600);
        }

        .item-actions {
          display: flex;
          gap: 0.5rem;
        }

        .edit-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .form-actions {
          display: flex;
          gap: 0.5rem;
          justify-content: flex-end;
        }

        @media (max-width: 768px) {
          .items-grid {
            grid-template-columns: 1fr;
          }

          .item-footer {
            flex-direction: column;
            align-items: flex-start;
          }

          .item-actions {
            width: 100%;
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
}
