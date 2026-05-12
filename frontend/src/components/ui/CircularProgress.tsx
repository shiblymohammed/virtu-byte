"use client";

import React from "react";

export interface CircularProgressProps {
  value: number;
  max: number;
  size?: number;
  strokeWidth?: number;
  color?: "primary" | "success" | "warning" | "error" | "info" | "cyan";
  showPercentage?: boolean;
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
  gradient?: boolean;
}

export default function CircularProgress({
  value,
  max,
  size = 120,
  strokeWidth = 10,
  color = "warning",
  showPercentage = true,
  showLabel = true,
  label = "Occupied",
  animated = true,
  gradient = true,
}: CircularProgressProps) {
  const percentage = Math.round((value / max) * 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const getGradientId = () => `gradient-${color}`;
  
  const getGradientColors = () => {
    switch (color) {
      case "primary":
        return { start: "#7C3AED", end: "#2563EB" };
      case "success":
        return { start: "#10B981", end: "#06B6D4" };
      case "warning":
        return { start: "#F97316", end: "#F59E0B" };
      case "error":
        return { start: "#EF4444", end: "#EC4899" };
      case "info":
        return { start: "#EC4899", end: "#8B5CF6" };
      case "cyan":
        return { start: "#06B6D4", end: "#3B82F6" };
      default:
        return { start: "#F97316", end: "#F59E0B" };
    }
  };

  const getSolidColor = () => {
    switch (color) {
      case "primary":
        return "#7C3AED";
      case "success":
        return "#10B981";
      case "warning":
        return "#F97316";
      case "error":
        return "#EF4444";
      case "info":
        return "#EC4899";
      case "cyan":
        return "#06B6D4";
      default:
        return "#F97316";
    }
  };

  const gradientColors = getGradientColors();

  return (
    <div className="circular-progress-container">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="circular-progress-svg"
      >
        {/* Define gradient */}
        {gradient && (
          <defs>
            <linearGradient
              id={getGradientId()}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor={gradientColors.start} />
              <stop offset="100%" stopColor={gradientColors.end} />
            </linearGradient>
          </defs>
        )}

        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--bg-elevated)"
          strokeWidth={strokeWidth}
          className="progress-bg"
        />

        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={gradient ? `url(#${getGradientId()})` : getSolidColor()}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className={`progress-circle ${animated ? "progress-animated" : ""}`}
        />
      </svg>

      {/* Center content */}
      <div className="progress-content">
        {showPercentage && (
          <div className="progress-percentage">{percentage}%</div>
        )}
        {showLabel && <div className="progress-label">{label}</div>}
      </div>

      <style jsx>{`
        .circular-progress-container {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .circular-progress-svg {
          transform: scaleX(-1);
        }

        .progress-bg {
          opacity: 0.2;
        }

        .progress-circle {
          transition: stroke-dashoffset 1s var(--ease-emphasized);
          filter: drop-shadow(0 0 8px currentColor);
        }

        .progress-animated {
          animation: progressGlow 2s ease-in-out infinite;
        }

        @keyframes progressGlow {
          0%,
          100% {
            filter: drop-shadow(0 0 8px currentColor);
          }
          50% {
            filter: drop-shadow(0 0 16px currentColor);
          }
        }

        .progress-content {
          position: absolute;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.25rem;
        }

        .progress-percentage {
          font-size: ${size * 0.25}px;
          font-weight: 700;
          color: var(--foreground);
          line-height: 1;
        }

        .progress-label {
          font-size: ${size * 0.1}px;
          font-weight: 500;
          color: var(--foreground-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
      `}</style>
    </div>
  );
}
