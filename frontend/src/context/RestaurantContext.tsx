"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

type Restaurant = {
  id: string;
  name: string;
};

type RestaurantContextType = {
  restaurant: Restaurant | null;
  loading: boolean;
};

const RestaurantContext = createContext<RestaurantContextType>({
  restaurant: null,
  loading: true,
});

export function RestaurantProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRestaurant() {
      try {
        const res = await apiFetch("/restaurants/mine");

        const data = await res.json();

        // If user has at least one restaurant
        if (data.length > 0) {
          setRestaurant(data[0]); // auto select first
        }
      } catch (err) {
        console.error("Failed to load restaurants", err);
      } finally {
        setLoading(false);
      }
    }

    fetchRestaurant();
  }, []);

  return (
    <RestaurantContext.Provider value={{ restaurant, loading }}>
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  return useContext(RestaurantContext);
}
