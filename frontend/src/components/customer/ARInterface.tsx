"use client";

import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/api";

type Props = {
  categories: any[];
  qrCode: string;
};

export default function ARInterface({ categories, qrCode }: Props) {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);


  const activeCategory = categories[activeCategoryIndex];
  const items = activeCategory.items;
  const activeItem = items[activeItemIndex];

  // Reset item when category changes
  useEffect(() => {
    setActiveItemIndex(0);
  }, [activeCategoryIndex]);

  function addToCart() {
    setCart((prev) => [...prev, activeItem]);
  }

async function placeOrder() {
  if (cart.length === 0) return;

  const items = cart.map((item) => ({
    menuItemId: item.id,
    quantity: 1,
  }));

  try {
    const res = await apiFetch("/orders", {
      method: "POST",
      body: JSON.stringify({
        qrCode: qrCode,
        items,
      }),
    });

    const text = await res.text();
    console.log("Order response:", text);

    if (!res.ok) {
      alert("Order failed: " + text);
      return;
    }

    setCart([]);
    setIsCartOpen(false);

    alert("Order placed successfully!");
  } catch (err) {
    console.error(err);
    alert("Network error while placing order");
  }
}


  return (
    <main className="relative w-screen h-screen bg-black text-white overflow-hidden">
      {/* Center preview area */}

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        {/* 3D viewer */}
        <model-viewer
          src={
            activeItem.arModelUrl ||
            "https://modelviewer.dev/shared-assets/models/Astronaut.glb"
          }
          auto-rotate
          camera-controls
          style={{ width: "300px", height: "300px" }}
          className="bg-gray-800"
          suppressHydrationWarning
        />

        {/* Add to cart button */}
        <button
          onClick={addToCart}
          className="bg-white text-black px-6 py-2 rounded-full font-semibold"
        >
          Add to Order
        </button>
      </div>

      {/* Top category bar */}
      <div className="absolute top-0 left-0 right-0 p-4 flex gap-3 overflow-x-auto">
        {categories.map((cat, index) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategoryIndex(index)}
            className={`px-4 py-2 rounded-full text-sm ${
              index === activeCategoryIndex
                ? "bg-white text-black"
                : "bg-white/20"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Cart counter */}
    <button
      onClick={() => setIsCartOpen(true)}
      className="absolute top-4 right-4 bg-white text-black px-4 py-2 rounded-full font-semibold"
    >
      Cart: {cart.length}
    </button>



      {/* Bottom item carousel */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="flex gap-4 overflow-x-auto">
          {items.map((item: any, index: number) => (
            <button
              key={item.id}
              onClick={() => setActiveItemIndex(index)}
              className={`min-w-[160px] rounded-xl p-3 ${
                index === activeItemIndex
                  ? "bg-white text-black"
                  : "bg-white/20 text-white"
              }`}
            >
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm">₹{item.price}</p>
            </button>
          ))}
        </div>
      </div>


            {/* Cart panel */}
      {isCartOpen && (
        <div className="absolute inset-0 bg-black/70 flex items-end">
          <div className="w-full bg-white text-black rounded-t-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Your Order</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-sm text-gray-500"
              >
                Close
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="text-gray-500">Cart is empty</p>
            ) : (
              <div className="space-y-3 mb-4">
                {cart.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between border-b pb-2"
                  >
                    <span>{item.name}</span>
                    <span>₹{item.price}</span>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={placeOrder}
              className="w-full bg-black text-white py-3 rounded-full font-semibold"
            >
              Place Order
            </button>
          </div>
        </div>
      )}



    </main>
  );
}
