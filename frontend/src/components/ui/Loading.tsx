"use client";

import React from "react";

export interface LoadingProps {
  size?: "sm" | "md" | "lg";
  text?: string;
  fullScreen?: boolean;
}

export default function Loading({
  size = "md",
  text,
  fullScreen = false,
}: LoadingProps) {
  const sizeMap = {
    sm: 32,
    md: 48,
    lg: 64,
  };

  const spinnerSize = sizeMap[size];

  const content = (
    <div className={`loading-container ${fullScreen ? "fullscreen" : ""}`}>
      <div className="loading-spinner" />
      {text && <p className="loading-text">{text}</p>}
      <style jsx>{`
        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          padding: 2rem;
        }

        .loading-container.fullscreen {
          position: fixed;
          inset: 0;
          background: var(--background);
          z-index: 9999;
        }

        .loading-spinner {
          width: ${spinnerSize}px;
          height: ${spinnerSize}px;
          border: ${size === "sm" ? 3 : 4}px solid var(--border);
          border-top-color: var(--primary-500);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        .loading-text {
          font-size: ${size === "sm" ? "0.875rem" : "1rem"};
          color: var(--foreground-secondary);
          margin: 0;
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );

  return content;
}

export function Skeleton({
  width = "100%",
  height = "20px",
  className = "",
}: {
  width?: string;
  height?: string;
  className?: string;
}) {
  return (
    <div className={`skeleton ${className}`}>
      <style jsx>{`
        .skeleton {
          width: ${width};
          height: ${height};
          background: linear-gradient(
            90deg,
            var(--background-secondary) 0%,
            var(--background-tertiary) 50%,
            var(--background-secondary) 100%
          );
          background-size: 200% 100%;
          border-radius: var(--radius);
          animation: shimmer 1.5s ease-in-out infinite;
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </div>
  );
}
