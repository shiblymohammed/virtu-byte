"use client";

import React from "react";

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function Toggle({
  checked,
  onChange,
  label,
  disabled = false,
  size = "md",
}: ToggleProps) {
  return (
    <label className={`toggle-container ${disabled ? "toggle-disabled" : ""}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className="toggle-input"
      />
      <span className={`toggle-switch toggle-${size}`}>
        <span className="toggle-slider" />
      </span>
      {label && <span className="toggle-label">{label}</span>}
      <style jsx>{`
        .toggle-container {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          user-select: none;
        }

        .toggle-disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .toggle-input {
          position: absolute;
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-switch {
          position: relative;
          display: inline-block;
          background: var(--bg-elevated);
          border: 2px solid var(--border);
          border-radius: var(--radius-full);
          transition: all var(--transition-base);
        }

        .toggle-sm {
          width: 36px;
          height: 20px;
        }

        .toggle-md {
          width: 44px;
          height: 24px;
        }

        .toggle-lg {
          width: 52px;
          height: 28px;
        }

        .toggle-slider {
          position: absolute;
          top: 2px;
          left: 2px;
          background: var(--foreground-tertiary);
          border-radius: 50%;
          transition: all var(--transition-base);
        }

        .toggle-sm .toggle-slider {
          width: 12px;
          height: 12px;
        }

        .toggle-md .toggle-slider {
          width: 16px;
          height: 16px;
        }

        .toggle-lg .toggle-slider {
          width: 20px;
          height: 20px;
        }

        .toggle-input:checked + .toggle-switch {
          background: var(--gradient-primary);
          border-color: var(--neon-purple);
          box-shadow: var(--glow-purple);
        }

        .toggle-input:checked + .toggle-sm .toggle-slider {
          transform: translateX(16px);
          background: white;
        }

        .toggle-input:checked + .toggle-md .toggle-slider {
          transform: translateX(20px);
          background: white;
        }

        .toggle-input:checked + .toggle-lg .toggle-slider {
          transform: translateX(24px);
          background: white;
        }

        .toggle-label {
          font-size: 0.875rem;
          color: var(--foreground);
        }

        .toggle-container:hover:not(.toggle-disabled) .toggle-switch {
          border-color: var(--border-hover);
        }
      `}</style>
    </label>
  );
}
