// components/ui/typography.tsx
"use client"

import * as React from "react"
import { cn } from "./cn"

/* ─── Display ─── Large hero / page titles ─── */
export function Display({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h1
      className={cn(
        "text-4xl md:text-5xl font-bold tracking-tight text-[var(--foreground)] leading-[1.1]",
        className
      )}
      {...props}
    />
  )
}

/* ─── Heading ─── Section headers ─── */
export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6
  gradient?: boolean
}

export function Heading({
  level = 2,
  gradient = false,
  className,
  children,
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as React.ElementType

  const sizeMap: Record<number, string> = {
    1: "text-3xl md:text-4xl",
    2: "text-2xl md:text-3xl",
    3: "text-xl md:text-2xl",
    4: "text-lg md:text-xl",
    5: "text-base md:text-lg",
    6: "text-sm md:text-base",
  }

  return (
    <Tag
      className={cn(
        "font-semibold leading-tight text-[var(--foreground)]",
        sizeMap[level],
        gradient &&
          "bg-gradient-to-r from-[var(--neon-purple-light)] to-[var(--neon-blue-light)] bg-clip-text text-transparent",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

/* ─── Body ─── Paragraph text ─── */
export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: "body" | "secondary" | "tertiary" | "muted"
  size?: "xs" | "sm" | "md" | "lg" | "xl"
  weight?: "normal" | "medium" | "semibold" | "bold"
}

const textVariantStyles: Record<string, string> = {
  body: "text-[var(--foreground)]",
  secondary: "text-[var(--foreground-secondary)]",
  tertiary: "text-[var(--foreground-tertiary)]",
  muted: "text-[var(--foreground-muted)]",
}

const textSizeStyles: Record<string, string> = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-xl",
}

const textWeightStyles: Record<string, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
}

export function Text({
  variant = "body",
  size = "md",
  weight = "normal",
  className,
  ...props
}: TextProps) {
  return (
    <p
      className={cn(
        "m-0 leading-relaxed",
        textVariantStyles[variant],
        textSizeStyles[size],
        textWeightStyles[weight],
        className
      )}
      {...props}
    />
  )
}

/* ─── Body (alias) ─── Quick muted paragraph ─── */
export function Body({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-sm text-white/70 m-0 leading-relaxed",
        className
      )}
      {...props}
    />
  )
}

/* ─── MonoNumber ─── Tabular/numeric display ─── */
export function MonoNumber({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "font-mono text-xl font-semibold tabular-nums text-[var(--foreground)]",
        className
      )}
      {...props}
    />
  )
}

/* ─── Label ─── Form labels ─── */
export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean
}

export function Label({
  required = false,
  className,
  children,
  ...props
}: LabelProps) {
  return (
    <label
      className={cn(
        "block text-sm font-medium text-[var(--foreground)] mb-2",
        className
      )}
      {...props}
    >
      {children}
      {required && (
        <span className="text-[var(--status-cancelled)] ml-1">*</span>
      )}
    </label>
  )
}
