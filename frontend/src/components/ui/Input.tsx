"use client";

import React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export default function Input({
  label,
  error,
  helperText,
  icon,
  iconPosition = "left",
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`input-wrapper ${className}`}>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
        </label>
      )}
      <div className="input-container">
        {icon && iconPosition === "left" && (
          <span className="input-icon input-icon-left">{icon}</span>
        )}
        <input
          id={inputId}
          className={`input ${error ? "input-error" : ""} ${
            icon ? `input-with-icon-${iconPosition}` : ""
          }`}
          {...props}
        />
        {icon && iconPosition === "right" && (
          <span className="input-icon input-icon-right">{icon}</span>
        )}
      </div>
      {error && <p className="input-error-text">{error}</p>}
      {helperText && !error && (
        <p className="input-helper-text">{helperText}</p>
      )}
      <style jsx>{`
        .input-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .input-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--foreground);
        }

        .input-container {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input {
          width: 100%;
          height: 42px;
          padding: 0 1rem;
          font-size: 0.9375rem;
          color: var(--foreground);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          transition: all var(--transition-base);
          outline: none;
        }

        .input:hover:not(:disabled) {
          border-color: var(--border-hover);
        }

        .input:focus {
          border-color: var(--border-focus);
          box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
        }

        .input:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .input-with-icon-left {
          padding-left: 2.75rem;
        }

        .input-with-icon-right {
          padding-right: 2.75rem;
        }

        .input-icon {
          position: absolute;
          display: flex;
          align-items: center;
          color: var(--foreground-tertiary);
          pointer-events: none;
        }

        .input-icon-left {
          left: 1rem;
        }

        .input-icon-right {
          right: 1rem;
        }

        .input-error {
          border-color: var(--error-500);
        }

        .input-error:focus {
          border-color: var(--error-500);
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
        }

        .input-error-text {
          font-size: 0.875rem;
          color: var(--error-500);
          margin: 0;
        }

        .input-helper-text {
          font-size: 0.875rem;
          color: var(--foreground-tertiary);
          margin: 0;
        }
      `}</style>
    </div>
  );
}

export function Textarea({
  label,
  error,
  helperText,
  className = "",
  id,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
  helperText?: string;
}) {
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`input-wrapper ${className}`}>
      {label && (
        <label htmlFor={textareaId} className="input-label">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={`textarea ${error ? "input-error" : ""}`}
        {...props}
      />
      {error && <p className="input-error-text">{error}</p>}
      {helperText && !error && (
        <p className="input-helper-text">{helperText}</p>
      )}
      <style jsx>{`
        .input-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .input-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--foreground);
        }

        .textarea {
          width: 100%;
          min-height: 100px;
          padding: 0.75rem 1rem;
          font-size: 0.9375rem;
          color: var(--foreground);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          transition: all var(--transition-base);
          outline: none;
          resize: vertical;
          font-family: inherit;
        }

        .textarea:hover:not(:disabled) {
          border-color: var(--border-hover);
        }

        .textarea:focus {
          border-color: var(--border-focus);
          box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
        }

        .textarea:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .input-error {
          border-color: var(--error-500);
        }

        .input-error:focus {
          border-color: var(--error-500);
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
        }

        .input-error-text {
          font-size: 0.875rem;
          color: var(--error-500);
          margin: 0;
        }

        .input-helper-text {
          font-size: 0.875rem;
          color: var(--foreground-tertiary);
          margin: 0;
        }
      `}</style>
    </div>
  );
}
