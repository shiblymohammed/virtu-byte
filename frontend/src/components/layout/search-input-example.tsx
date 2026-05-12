"use client";

import React, { useState } from "react";
import SearchInput, { SearchResult } from "./search-input";

/**
 * Example usage of SearchInput component
 * This file demonstrates how to integrate the SearchInput component
 */
export default function SearchInputExample() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  // Mock search function - replace with actual API call
  const handleSearch = async (query: string) => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Mock results
      const mockResults: SearchResult[] = [
        {
          id: "1",
          type: "restaurant" as const,
          title: "Pizza Palace",
          subtitle: "Italian Restaurant",
          href: "/super-admin/restaurants/1",
        },
        {
          id: "2",
          type: "admin" as const,
          title: "John Doe",
          subtitle: "Restaurant Admin",
          href: "/super-admin/admins/2",
        },
        {
          id: "3",
          type: "menu" as const,
          title: "Order #12345",
          subtitle: "Table 5 - $45.99",
          href: "/super-admin/orders/12345",
        },
      ].filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase())
      );

      setResults(mockResults);
      setLoading(false);
    }, 500);
  };

  return (
    <div style={{ padding: "2rem", background: "var(--bg-base)" }}>
      <h2 style={{ color: "var(--foreground)", marginBottom: "1rem" }}>
        SearchInput Component Example
      </h2>
      <SearchInput
        placeholder="Search restaurants, admins, orders..."
        onSearch={handleSearch}
        results={results}
        loading={loading}
      />
    </div>
  );
}
