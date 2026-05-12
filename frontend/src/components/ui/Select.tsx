"use client";

import React from "react";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: Array<{ value: string; label: string }>;
}

export default function Select({
  label,
  error,
  helperText,
  options,
  className = "",
  id,
  ...props
}: SelectProps) {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`select-wrapper ${className}`}>
      {label && (
        <label htmlFor={selectId} className="select-label">
          {label}
        </label>
      )}
      <div className="select-container">
        <select
          id={selectId}
          className={`select ${error ? "select-error" : ""}`}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="select-icon">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </div>
      {error && <p className="select-error-text">{error}</p>}
      {helperText && !error && (
        <p className="select-helper-text">{helperText}</p>
      )}
      <style jsx>{`
        .select-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .select-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--foreground);
        }

        .select-container {
          position: relative;
          display: flex;
          align-items: center;
        }

        .select {
          width: 100%;
          height: 42px;
          padding: 0 2.5rem 0 1rem;
          font-size: 0.9375rem;
          color: var(--foreground);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          transition: all var(--transition-base);
          outline: none;
          appearance: none;
          cursor: pointer;
        }

        .select:hover:not(:disabled) {
          border-color: var(--border-hover);
        }

        .select:focus {
          border-color: var(--border-focus);
          box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
        }

        .select:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .select-icon {
          position: absolute;
          right: 1rem;
          display: flex;
          align-items: center;
          color: var(--foreground-tertiary);
          pointer-events: none;
        }

        .select-error {
          border-color: var(--error-500);
        }

        .select-error:focus {
          border-color: var(--error-500);
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
        }

        .select-error-text {
          font-size: 0.875rem;
          color: var(--error-500);
          margin: 0;
        }

        .select-helper-text {
          font-size: 0.875rem;
          color: var(--foreground-tertiary);
          margin: 0;
        }
      `}</style>
    </div>
  );
}
