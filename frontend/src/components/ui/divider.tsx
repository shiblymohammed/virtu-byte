"use client";

import React from "react";

export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  variant?: "solid" | "dashed" | "gradient" | "glow";
  spacing?: "none" | "sm" | "md" | "lg";
  className?: string;
}

export default function Divider({
  orientation = "horizontal",
  variant = "solid",
  spacing = "md",
  className = "",
}: DividerProps) {
  return (
    <div className={`divider divider-${orientation} divider-${variant} divider-spacing-${spacing} ${className}`}>
      <style jsx>{`
        .divider {
          border: none;
        }

        /* Horizontal */
        .divider-horizontal {
          width: 100%;
          height: 1px;
        }

        /* Vertical */
        .divider-vertical {
          width: 1px;
          height: 100%;
        }

        /* Variants */
        .divider-solid {
          background: var(--border);
        }

        .divider-dashed {
          background: repeating-linear-gradient(
            90deg,
            var(--border) 0,
            var(--border) 4px,
            transparent 4px,
            transparent 8px
          );
        }

        .divider-gradient {
          background: var(--gradient-primary);
          opacity: 0.3;
        }

        .divider-glow {
          background: var(--neon-purple);
          box-shadow: 0 0 8px var(--neon-purple);
        }

        /* Spacing */
        .divider-spacing-none {
          margin: 0;
        }

        .divider-spacing-sm.divider-horizontal {
          margin: var(--space-sm) 0;
        }

        .divider-spacing-sm.divider-vertical {
          margin: 0 var(--space-sm);
        }

        .divider-spacing-md.divider-horizontal {
          margin: var(--space-md) 0;
        }

        .divider-spacing-md.divider-vertical {
          margin: 0 var(--space-md);
        }

        .divider-spacing-lg.divider-horizontal {
          margin: var(--space-lg) 0;
        }

        .divider-spacing-lg.divider-vertical {
          margin: 0 var(--space-lg);
        }
      `}</style>
    </div>
  );
}
