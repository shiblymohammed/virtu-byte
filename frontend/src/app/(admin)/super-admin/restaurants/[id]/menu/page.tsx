"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { Card, CardHeader, CardTitle, CardContent, Button, Input, Select, Badge, ImageUpload } from "@/components/ui";

export default function RestaurantMenuPage() {
  const params = useParams();
  const restaurantId = params?.id as string;

  const [categories, setCategories] = useState<any[]>([]);
  const [categoryName, setCategoryName] = useState("");
  const [categoryImageUrl, setCategoryImageUrl] = useState("");
  const [categoryOrder, setCategoryOrder] = useState("");
  const [creatingCategory, setCreatingCategory] = useState(false);

  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("");
  const [itemDescription, setItemDescription] = useState("");
  const [itemImageUrl, setItemImageUrl] = useState("");
  const [itemCategoryId, setItemCategoryId] = useState("");
  const [itemArModelUrl, setItemArModelUrl] = useState("");
  const [creatingItem, setCreatingItem] = useState(false);

  useEffect(() => {
    if (restaurantId) {
      fetchCategories();
    }
  }, [restaurantId]);

  async function fetchCategories() {
    try {
      const res = await apiFetch(`/menu/restaurant/${restaurantId}`);
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
      setCategories([]);
    }
  }

  async function createCategory() {
    if (!categoryName || !categoryOrder) return;

    try {
      setCreatingCategory(true);
      const res = await apiFetch("/menu/categories", {
        method: "POST",
        body: JSON.stringify({
          name: categoryName,
          imageUrl: categoryImageUrl || undefined,
          order: Number(categoryOrder),
          restaurantId,
        }),
      });

      if (res.ok) {
        setCategoryName("");
        setCategoryImageUrl("");
        setCategoryOrder("");
        fetchCategories();
      }
    } catch (err) {
      console.error("Failed to create category:", err);
      alert("Failed to create category");
    } finally {
      setCreatingCategory(false);
    }
  }

  async function createItem() {
    if (!itemName || !itemPrice || !itemCategoryId) return;

    try {
      setCreatingItem(true);
      const res = await apiFetch("/menu/items", {
        method: "POST",
        body: JSON.stringify({
          name: itemName,
          price: Number(itemPrice),
          description: itemDescription || undefined,
          imageUrl: itemImageUrl || undefined,
          categoryId: itemCategoryId,
          arModelUrl: itemArModelUrl || undefined,
        }),
      });

      if (res.ok) {
        setItemName("");
        setItemPrice("");
        setItemDescription("");
        setItemImageUrl("");
        setItemArModelUrl("");
        fetchCategories();
      }
    } catch (err) {
      console.error("Failed to create item:", err);
      alert("Failed to create item");
    } finally {
      setCreatingItem(false);
    }
  }

  const categoryOptions = categories.map((cat) => ({
    value: cat.id,
    label: cat.name,
  }));

  return (
    <div className="menu-content">
      {/* Create Category */}
      <Card variant="elevated" padding="lg">
        <CardHeader>
          <CardTitle>Create Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="create-form">
            <div className="form-row">
              <Input
                label="Category Name"
                placeholder="e.g., Appetizers, Main Course"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                  </svg>
                }
              />
              <Input
                label="Display Order"
                type="number"
                placeholder="1, 2, 3..."
                value={categoryOrder}
                onChange={(e) => setCategoryOrder(e.target.value)}
              />
            </div>
            <ImageUpload
              label="Category Image (Optional)"
              value={categoryImageUrl}
              onChange={setCategoryImageUrl}
              folder="menu-categories"
              disabled={creatingCategory}
            />
            <Button
              variant="primary"
              onClick={createCategory}
              loading={creatingCategory}
              disabled={!categoryName || !categoryOrder}
            >
              Add Category
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Create Item */}
      <Card variant="elevated" padding="lg">
        <CardHeader>
          <CardTitle>Create Menu Item</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="create-form">
            <div className="form-grid">
              <Input
                label="Item Name"
                placeholder="e.g., Margherita Pizza"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                }
              />
              <Input
                label="Price"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={itemPrice}
                onChange={(e) => setItemPrice(e.target.value)}
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="1" x2="12" y2="23" />
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                }
              />
              <Select
                label="Category"
                options={[
                  { value: "", label: "Select category" },
                  ...categoryOptions,
                ]}
                value={itemCategoryId}
                onChange={(e) => setItemCategoryId(e.target.value)}
              />
              <Input
                label="Description (Optional)"
                placeholder="Brief description of the item"
                value={itemDescription}
                onChange={(e) => setItemDescription(e.target.value)}
              />
            </div>
            <ImageUpload
              label="Item Image (Optional)"
              value={itemImageUrl}
              onChange={setItemImageUrl}
              folder="menu-items"
              disabled={creatingItem}
            />
            <ImageUpload
              label="3D Model - GLB File (Optional)"
              value={itemArModelUrl}
              onChange={setItemArModelUrl}
              folder="ar-models"
              accept=".glb,.gltf"
              disabled={creatingItem}
            />
            <Button
              variant="primary"
              onClick={createItem}
              loading={creatingItem}
              disabled={!itemName || !itemPrice || !itemCategoryId}
            >
              Add Menu Item
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Categories List */}
      {categories.length === 0 ? (
        <Card variant="elevated" padding="lg">
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            <h3>No Categories Yet</h3>
            <p>Create your first category to start building the menu.</p>
          </div>
        </Card>
      ) : (
        <div className="categories-list">
          {categories.map((cat) => (
            <Card key={cat.id} variant="elevated" padding="lg">
              <CardHeader>
                <div className="category-header">
                  <div className="category-title-section">
                    {cat.imageUrl && (
                      <img src={cat.imageUrl} alt={cat.name} className="category-image" />
                    )}
                    <CardTitle>{cat.name}</CardTitle>
                  </div>
                  <Badge variant="info">{cat.items?.length || 0} items</Badge>
                </div>
              </CardHeader>
              <CardContent>
                {cat.items?.length === 0 ? (
                  <p className="no-items">No items in this category</p>
                ) : (
                  <div className="items-grid">
                    {cat.items.map((item: any) => (
                      <div key={item.id} className="menu-item">
                        {item.imageUrl && (
                          <img src={item.imageUrl} alt={item.name} className="item-image" />
                        )}
                        <div className="item-content">
                          <div className="item-header">
                            <h4 className="item-name">{item.name}</h4>
                            <span className="item-price">${item.price.toFixed(2)}</span>
                          </div>
                          {item.description && (
                            <p className="item-description">{item.description}</p>
                          )}
                          <div className="item-badges">
                            {item.imageUrl && (
                              <div className="item-badge">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                  <circle cx="8.5" cy="8.5" r="1.5" />
                                  <polyline points="21 15 16 10 5 21" />
                                </svg>
                                <span>Image</span>
                              </div>
                            )}
                            {item.arModelUrl && (
                              <div className="item-badge">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                                </svg>
                                <span>3D Model</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <style jsx>{`
        .menu-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .create-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1.5rem;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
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

        .categories-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .category-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .category-title-section {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .category-image {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          object-fit: cover;
          border: 2px solid var(--border);
        }

        .no-items {
          text-align: center;
          color: var(--foreground-tertiary);
          padding: 2rem;
          margin: 0;
        }

        .items-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1rem;
        }

        .menu-item {
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          background: var(--surface);
          transition: all var(--transition-base);
          overflow: hidden;
        }

        .menu-item:hover {
          border-color: var(--border-hover);
          box-shadow: var(--shadow-md);
          transform: translateY(-2px);
        }

        .item-image {
          width: 100%;
          height: 160px;
          object-fit: cover;
          background: var(--surface-hover);
        }

        .item-content {
          padding: 1rem;
        }

        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .item-name {
          font-size: 1rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0;
          flex: 1;
        }

        .item-price {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--primary-600);
          white-space: nowrap;
        }

        .item-description {
          font-size: 0.875rem;
          color: var(--foreground-secondary);
          margin: 0 0 0.75rem 0;
          line-height: 1.5;
        }

        .item-badges {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .item-badge {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.25rem 0.5rem;
          background: var(--accent-100);
          color: var(--accent-600);
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 500;
        }

        :global([data-theme="dark"]) .item-badge {
          background: rgba(139, 92, 246, 0.2);
          color: var(--accent-400);
        }

        @media (max-width: 768px) {
          .form-row,
          .form-grid {
            grid-template-columns: 1fr;
          }

          .items-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
