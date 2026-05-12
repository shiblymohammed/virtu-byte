"use client";

import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "bordered" | "elevated" | "glass" | "gradient";
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
  clickable?: boolean;
}

export default function Card({
  children,
  variant = "default",
  padding = "md",
  hover = false,
  clickable = false,
  className = "",
  ...props
}: CardProps) {
  const cardClasses = `
    card
    card-${variant}
    card-padding-${padding}
    ${hover ? "card-hover" : ""}
    ${clickable ? "card-clickable" : ""}
    ${className}
  `;

  return (
    <div className={cardClasses} {...props}>
      {children}
      <style jsx>{`
        .card {
          border-radius: var(--radius-xl);
          transition: all var(--transition-base);
          position: relative;
          overflow: hidden;
        }

        /* Padding */
        .card-padding-none {
          padding: 0;
        }

        .card-padding-sm {
          padding: 1rem;
        }

        .card-padding-md {
          padding: 1.5rem;
        }

        .card-padding-lg {
          padding: 2rem;
        }

        /* Variants */
        .card-default {
          background: var(--surface);
          box-shadow: var(--shadow);
        }

        .card-bordered {
          background: var(--surface);
          border: 1px solid var(--border);
        }

        .card-elevated {
          background: var(--surface);
          box-shadow: var(--shadow-lg);
        }

        .card-glass {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        [data-theme="dark"] .card-glass {
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .card-gradient {
          background: var(--gradient-primary);
          color: white;
        }

        /* Hover Effects */
        .card-hover:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-xl);
        }

        .card-clickable {
          cursor: pointer;
        }

        .card-clickable:active {
          transform: scale(0.98);
        }

        /* Glow effect on hover for elevated cards */
        .card-elevated.card-hover:hover {
          box-shadow: 0 20px 25px -5px rgba(139, 92, 246, 0.2),
            0 8px 10px -6px rgba(139, 92, 246, 0.1);
        }
      `}</style>
    </div>
  );
}

export function CardHeader({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`card-header ${className}`} {...props}>
      {children}
      <style jsx>{`
        .card-header {
          margin-bottom: 1rem;
        }
      `}</style>
    </div>
  );
}

export function CardTitle({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={`card-title ${className}`} {...props}>
      {children}
      <style jsx>{`
        .card-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0;
        }
      `}</style>
    </h3>
  );
}

export function CardDescription({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={`card-description ${className}`} {...props}>
      {children}
      <style jsx>{`
        .card-description {
          font-size: 0.875rem;
          color: var(--foreground-secondary);
          margin: 0.25rem 0 0 0;
        }
      `}</style>
    </p>
  );
}

export function CardContent({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`card-content ${className}`} {...props}>
      {children}
      <style jsx>{`
        .card-content {
          /* Content styles */
        }
      `}</style>
    </div>
  );
}

export function CardFooter({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`card-footer ${className}`} {...props}>
      {children}
      <style jsx>{`
        .card-footer {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }
      `}</style>
    </div>
  );
}
