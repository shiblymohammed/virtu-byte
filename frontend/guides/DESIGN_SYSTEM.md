# 🎨 Modern SaaS Design System

A comprehensive, theme-aware design system for the AR Menu admin dashboards with animations, modern UI components, and professional styling.

## 📋 Table of Contents

- [Overview](#overview)
- [Theme System](#theme-system)
- [UI Components](#ui-components)
- [Layout Components](#layout-components)
- [Chart Components](#chart-components)
- [Animations](#animations)
- [Usage Examples](#usage-examples)
- [Migration Guide](#migration-guide)

---

## 🌟 Overview

This design system provides:

✅ **Centralized Theme Management** - Light/Dark mode with CSS variables  
✅ **Modern UI Components** - Button, Card, Input, Select, Badge, etc.  
✅ **Animated Charts** - Recharts with theme-aware colors and animations  
✅ **Responsive Layouts** - AdminLayout with sidebar and header  
✅ **Smooth Animations** - Entrance animations, transitions, and micro-interactions  
✅ **Professional Styling** - Gradients, shadows, glassmorphism effects  

---

## 🎭 Theme System

### Setup

The theme system is already configured in your app:

```tsx
// app/layout.tsx
import { ThemeProvider } from "@/context/ThemeContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

### Using the Theme

```tsx
import { useTheme } from "@/context/ThemeContext";

function MyComponent() {
  const { theme, toggleTheme, setTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  );
}
```

### Theme Toggle Button

```tsx
import ThemeToggle from "@/components/ThemeToggle";

<ThemeToggle />
```

### CSS Variables

All theme colors are available as CSS variables:

```css
/* Primary Colors */
var(--primary-500)
var(--primary-600)

/* Semantic Colors */
var(--background)
var(--foreground)
var(--surface)
var(--border)

/* Gradients */
var(--gradient-primary)
var(--gradient-success)
var(--gradient-warning)

/* Chart Colors */
var(--chart-1) through var(--chart-6)
```

---

## 🧩 UI Components

### Button

```tsx
import { Button } from "@/components/ui";

<Button variant="primary" size="md">
  Click Me
</Button>

<Button variant="outline" loading>
  Loading...
</Button>

<Button 
  variant="success" 
  icon={<Icon />}
  iconPosition="left"
>
  With Icon
</Button>
```

**Variants:** `primary`, `secondary`, `outline`, `ghost`, `danger`, `success`  
**Sizes:** `sm`, `md`, `lg`

### Card

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui";

<Card variant="elevated" padding="lg" hover>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description</CardDescription>
  </CardHeader>
  <CardContent>
    Your content here
  </CardContent>
</Card>
```

**Variants:** `default`, `bordered`, `elevated`, `glass`, `gradient`  
**Padding:** `none`, `sm`, `md`, `lg`

### Input

```tsx
import { Input, Textarea } from "@/components/ui";

<Input
  label="Email"
  placeholder="Enter email"
  error="Invalid email"
  icon={<EmailIcon />}
  iconPosition="left"
/>

<Textarea
  label="Description"
  helperText="Max 500 characters"
/>
```

### Select

```tsx
import { Select } from "@/components/ui";

<Select
  label="Choose option"
  options={[
    { value: "1", label: "Option 1" },
    { value: "2", label: "Option 2" },
  ]}
  value={selected}
  onChange={(e) => setSelected(e.target.value)}
/>
```

### Badge

```tsx
import { Badge } from "@/components/ui";

<Badge variant="success">Active</Badge>
<Badge variant="warning" dot>Pending</Badge>
<Badge variant="error" size="lg">Error</Badge>
```

**Variants:** `default`, `primary`, `success`, `warning`, `error`, `info`, `outline`  
**Sizes:** `sm`, `md`, `lg`

### StatsCard

```tsx
import { StatsCard } from "@/components/ui";

<StatsCard
  title="Total Revenue"
  value="$45,231"
  subtitle="Last 30 days"
  icon={<DollarIcon />}
  trend={{
    value: 12.5,
    isPositive: true
  }}
  variant="gradient"
  color="primary"
/>
```

**Variants:** `default`, `gradient`, `glass`  
**Colors:** `primary`, `success`, `warning`, `error`, `info`

---

## 📐 Layout Components

### AdminLayout

```tsx
import AdminLayout from "@/components/layout/AdminLayout";
import { Badge, Select } from "@/components/ui";

<AdminLayout
  title="Dashboard"
  subtitle="Welcome back!"
  actions={
    <>
      <Badge variant="info" dot>Live</Badge>
      <Select options={rangeOptions} />
    </>
  }
  sidebar={<MySidebar />}
>
  <YourContent />
</AdminLayout>
```

Features:
- Sticky header with theme toggle
- Optional sidebar
- Responsive design
- Gradient title text
- Action buttons area

---

## 📊 Chart Components

### ChartCard

```tsx
import ChartCard from "@/components/ui/ChartCard";
import { Select } from "@/components/ui";

<ChartCard
  title="Revenue Trend"
  description="Last 30 days"
  action={<Select options={periods} />}
  loading={isLoading}
>
  <YourChart />
</ChartCard>
```

### AnimatedChart with Recharts

```tsx
import AnimatedChart, { 
  useChartColors, 
  ChartGradients,
  customTooltipStyles 
} from "@/components/charts/AnimatedChart";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

function MyChart() {
  const colors = useChartColors();
  
  return (
    <AnimatedChart delay={100}>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <ChartGradients />
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="date" stroke="var(--foreground-tertiary)" />
          <YAxis stroke="var(--foreground-tertiary)" />
          <Tooltip {...customTooltipStyles} />
          <Area
            type="monotone"
            dataKey="value"
            stroke={colors.primary}
            fill="url(#gradientPrimary)"
            strokeWidth={3}
            animationDuration={1000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </AnimatedChart>
  );
}
```

**Available Gradients:**
- `gradientPrimary`
- `gradientSecondary`
- `gradientSuccess`
- `gradientWarning`

---

## ✨ Animations

### Built-in Animation Classes

```tsx
<div className="animate-fade-in">Fades in</div>
<div className="animate-slide-up">Slides up</div>
<div className="animate-slide-down">Slides down</div>
<div className="animate-scale-in">Scales in</div>
<div className="animate-pulse">Pulses</div>
```

### Stagger Children Animation

```tsx
<div className="stagger-children">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
  {/* Each child animates with a delay */}
</div>
```

### Hover Effects

```tsx
<div className="hover-lift">Lifts on hover</div>
<div className="hover-glow">Glows on hover</div>
```

### Utility Classes

```tsx
<div className="glass-effect">Glassmorphism</div>
<h1 className="gradient-text">Gradient text</h1>
```

---

## 📚 Usage Examples

### Complete Dashboard Example

See the refactored dashboards:
- `frontend/src/app/(admin)/super-admin/dashboard/page-new.tsx`
- `frontend/src/app/(admin)/restaurant/dashboard/page-new.tsx`

### Quick Stats Grid

```tsx
<div className="stats-grid stagger-children">
  <StatsCard
    title="Revenue"
    value="$45,231"
    icon={<DollarIcon />}
    trend={{ value: 12.5, isPositive: true }}
    variant="gradient"
    color="primary"
  />
  <StatsCard
    title="Orders"
    value="1,234"
    icon={<OrderIcon />}
    variant="gradient"
    color="success"
  />
</div>

<style jsx>{`
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }
`}</style>
```

### Chart with Theme Colors

```tsx
import { useChartColors } from "@/components/charts/AnimatedChart";

function MyChart() {
  const colors = useChartColors();
  
  return (
    <BarChart data={data}>
      <Bar dataKey="value" fill={colors.primary} />
      <Bar dataKey="value2" fill={colors.success} />
    </BarChart>
  );
}
```

---

## 🔄 Migration Guide

### Step 1: Replace Old Components

**Before:**
```tsx
<div className="bg-white p-6 rounded-xl shadow">
  <p className="text-gray-500 text-sm">Title</p>
  <p className="text-2xl font-bold">{value}</p>
</div>
```

**After:**
```tsx
<StatsCard
  title="Title"
  value={value}
  variant="elevated"
/>
```

### Step 2: Use AdminLayout

**Before:**
```tsx
<main className="min-h-screen bg-gray-100 p-8">
  <h1 className="text-3xl font-bold">Dashboard</h1>
  {/* content */}
</main>
```

**After:**
```tsx
<AdminLayout title="Dashboard" subtitle="Welcome back!">
  {/* content */}
</AdminLayout>
```

### Step 3: Add Animations

```tsx
// Add to your grid containers
<div className="stagger-children">
  {items.map(item => <Card key={item.id}>{item}</Card>)}
</div>
```

### Step 4: Update Charts

Wrap your Recharts components with `AnimatedChart` and use theme colors:

```tsx
<ChartCard title="Revenue">
  <AnimatedChart>
    <ResponsiveContainer width="100%" height={300}>
      {/* Your chart */}
    </ResponsiveContainer>
  </AnimatedChart>
</ChartCard>
```

---

## 🎨 Color Palette

### Primary (Purple)
- 50: `#f5f3ff`
- 500: `#8b5cf6`
- 900: `#4c1d95`

### Accent (Cyan)
- 50: `#ecfeff`
- 500: `#06b6d4`
- 900: `#164e63`

### Success (Green)
- 500: `#22c55e`

### Warning (Orange)
- 500: `#f59e0b`

### Error (Red)
- 500: `#ef4444`

---

## 🚀 Next Steps

1. **Replace old dashboard pages** with the new refactored versions
2. **Update all admin pages** to use the new components
3. **Add theme toggle** to all admin layouts
4. **Implement animations** on page transitions
5. **Customize colors** in `frontend/src/styles/theme.css` if needed

---

## 📝 Notes

- All components are fully typed with TypeScript
- Theme persists in localStorage
- Animations are optimized for performance
- Charts automatically adapt to theme changes
- Responsive design works on all screen sizes

---

**Happy coding! 🎉**
