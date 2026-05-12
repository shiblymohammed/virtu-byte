"use client";

import React, { useState, useEffect } from "react";

export interface AnimatedChartProps {
  children: React.ReactNode;
  delay?: number;
}

export default function AnimatedChart({
  children,
  delay = 0,
}: AnimatedChartProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className={`animated-chart ${isVisible ? "visible" : ""}`}>
      {children}
      <style jsx>{`
        .animated-chart {
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .animated-chart.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
}

// Custom chart colors that adapt to theme
export const useChartColors = () => {
  const [colors, setColors] = useState({
    primary: "#8b5cf6",
    secondary: "#06b6d4",
    success: "#22c55e",
    warning: "#f59e0b",
    error: "#ef4444",
    info: "#ec4899",
  });

  useEffect(() => {
    const updateColors = () => {
      const root = document.documentElement;
      const computedStyle = getComputedStyle(root);

      setColors({
        primary: computedStyle.getPropertyValue("--chart-1").trim(),
        secondary: computedStyle.getPropertyValue("--chart-2").trim(),
        success: computedStyle.getPropertyValue("--chart-3").trim(),
        warning: computedStyle.getPropertyValue("--chart-4").trim(),
        error: computedStyle.getPropertyValue("--chart-5").trim(),
        info: computedStyle.getPropertyValue("--chart-6").trim(),
      });
    };

    updateColors();

    // Listen for theme changes
    const observer = new MutationObserver(updateColors);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  return colors;
};

// Gradient definitions for charts
export const ChartGradients = () => (
  <defs>
    <linearGradient id="gradientPrimary" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.8} />
      <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.1} />
    </linearGradient>
    <linearGradient id="gradientSecondary" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.8} />
      <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0.1} />
    </linearGradient>
    <linearGradient id="gradientSuccess" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="var(--chart-3)" stopOpacity={0.8} />
      <stop offset="100%" stopColor="var(--chart-3)" stopOpacity={0.1} />
    </linearGradient>
    <linearGradient id="gradientWarning" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="var(--chart-4)" stopOpacity={0.8} />
      <stop offset="100%" stopColor="var(--chart-4)" stopOpacity={0.1} />
    </linearGradient>
  </defs>
);

// Custom tooltip styles
export const customTooltipStyles = {
  contentStyle: {
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-md)",
    boxShadow: "var(--shadow-lg)",
    padding: "12px",
  },
  labelStyle: {
    color: "var(--foreground)",
    fontWeight: 600,
    marginBottom: "4px",
  },
  itemStyle: {
    color: "var(--foreground-secondary)",
    fontSize: "14px",
  },
};
