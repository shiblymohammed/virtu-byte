# ⚡ Quick Start Guide - Modern SaaS Design System

Get up and running with the new design system in 5 minutes!

## 🎯 What You Get

✨ **Professional SaaS Design** - Modern, clean, and polished UI  
🎨 **Light/Dark Theme** - Automatic theme switching with persistence  
📊 **Animated Charts** - Beautiful Recharts with smooth animations  
🧩 **Component Library** - 10+ ready-to-use UI components  
📱 **Fully Responsive** - Works perfectly on all devices  
⚡ **Performance Optimized** - Fast loading and smooth animations  

---

## 🚀 Quick Setup (Already Done!)

The foundation is already set up:

✅ Theme system configured  
✅ ThemeProvider wrapping your app  
✅ CSS variables defined  
✅ Component library created  
✅ Example dashboards ready  

---

## 📦 Available Components

### Import Everything You Need

```tsx
import {
  Button,
  Card, CardHeader, CardTitle, CardDescription, CardContent,
  Input, Textarea,
  Select,
  Badge,
  StatsCard,
  Loading, Skeleton,
  ChartCard
} from "@/components/ui";

import AdminLayout from "@/components/layout/AdminLayout";
import ThemeToggle from "@/components/ThemeToggle";
import AnimatedChart, { useChartColors } from "@/components/charts/AnimatedChart";
```

---

## 🎨 Common Patterns

### 1. Basic Page Layout

```tsx
import AdminLayout from "@/components/layout/AdminLayout";
import { Button, Badge } from "@/components/ui";

export default function MyPage() {
  return (
    <AdminLayout
      title="My Dashboard"
      subtitle="Welcome back!"
      actions={
        <>
          <Badge variant="success" dot>Live</Badge>
          <Button variant="primary">Add New</Button>
        </>
      }
    >
      {/* Your content here */}
    </AdminLayout>
  );
}
```

### 2. Stats Grid

```tsx
import { StatsCard } from "@/components/ui";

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

### 3. Chart with Animation

```tsx
import ChartCard from "@/components/ui/ChartCard";
import AnimatedChart, { useChartColors, customTooltipStyles } from "@/components/charts/AnimatedChart";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

function MyChart({ data }) {
  const colors = useChartColors();
  
  return (
    <ChartCard title="Revenue Trend" description="Last 30 days">
      <AnimatedChart>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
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
            />
          </AreaChart>
        </ResponsiveContainer>
      </AnimatedChart>
    </ChartCard>
  );
}
```

### 4. Form

```tsx
import { Input, Select, Button, Card } from "@/components/ui";

<Card variant="elevated" padding="lg">
  <form onSubmit={handleSubmit}>
    <div className="form-fields">
      <Input
        label="Name"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      
      <Select
        label="Category"
        options={categories}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      
      <div className="form-actions">
        <Button type="submit" variant="primary">Save</Button>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
      </div>
    </div>
  </form>
</Card>

<style jsx>{`
  .form-fields {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .form-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
  }
`}</style>
```

### 5. Data Table

```tsx
import { Card, Badge } from "@/components/ui";

<Card variant="elevated" padding="none">
  <div className="table-container">
    <table className="data-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Status</th>
          <th>Value</th>
        </tr>
      </thead>
      <tbody>
        {data.map(item => (
          <tr key={item.id}>
            <td>{item.name}</td>
            <td>
              <Badge variant={item.status === 'active' ? 'success' : 'default'}>
                {item.status}
              </Badge>
            </td>
            <td>${item.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</Card>

<style jsx>{`
  .table-container {
    overflow-x: auto;
  }
  
  .data-table {
    width: 100%;
    border-collapse: collapse;
  }
  
  .data-table th {
    background: var(--background-secondary);
    padding: 1rem;
    text-align: left;
    font-weight: 600;
    color: var(--foreground);
    border-bottom: 1px solid var(--border);
  }
  
  .data-table td {
    padding: 1rem;
    border-bottom: 1px solid var(--border);
    color: var(--foreground-secondary);
  }
  
  .data-table tbody tr:hover {
    background: var(--surface-hover);
  }
`}</style>
```

---

## 🎭 Theme Usage

### Toggle Theme

```tsx
import ThemeToggle from "@/components/ThemeToggle";

// Already included in AdminLayout, but you can use it anywhere:
<ThemeToggle />
```

### Access Theme in Code

```tsx
import { useTheme } from "@/context/ThemeContext";

function MyComponent() {
  const { theme, toggleTheme, setTheme } = useTheme();
  
  return (
    <div>
      Current theme: {theme}
      <button onClick={toggleTheme}>Toggle</button>
      <button onClick={() => setTheme('dark')}>Dark</button>
      <button onClick={() => setTheme('light')}>Light</button>
    </div>
  );
}
```

---

## 🎨 CSS Variables

Use these in your styles:

```css
/* Colors */
var(--primary-500)
var(--success-500)
var(--warning-500)
var(--error-500)

/* Semantic */
var(--background)
var(--foreground)
var(--surface)
var(--border)

/* Gradients */
var(--gradient-primary)
var(--gradient-success)

/* Spacing */
var(--radius-md)
var(--radius-lg)

/* Transitions */
var(--transition-base)
var(--transition-slow)

/* Shadows */
var(--shadow)
var(--shadow-md)
var(--shadow-lg)
```

---

## ✨ Animation Classes

Add these to your elements:

```tsx
<div className="animate-fade-in">Fades in</div>
<div className="animate-slide-up">Slides up</div>
<div className="animate-scale-in">Scales in</div>

{/* Stagger children animations */}
<div className="stagger-children">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

{/* Hover effects */}
<div className="hover-lift">Lifts on hover</div>
<div className="hover-glow">Glows on hover</div>

{/* Utility classes */}
<div className="glass-effect">Glassmorphism</div>
<h1 className="gradient-text">Gradient text</h1>
```

---

## 📊 Chart Colors

```tsx
import { useChartColors } from "@/components/charts/AnimatedChart";

function MyChart() {
  const colors = useChartColors();
  
  // Available colors:
  colors.primary    // Purple
  colors.secondary  // Cyan
  colors.success    // Green
  colors.warning    // Orange
  colors.error      // Red
  colors.info       // Pink
}
```

---

## 🔥 Pro Tips

1. **Always use AdminLayout** for admin pages - it includes theme toggle and consistent styling

2. **Use stagger-children** for lists - adds smooth entrance animations

3. **Wrap charts with AnimatedChart** - automatic entrance animations

4. **Use theme colors** - `var(--primary-500)` instead of hardcoded colors

5. **Add loading states** - Use `<Loading />` or `loading` prop on buttons

6. **Use semantic variants** - `success`, `warning`, `error` for status indicators

7. **Responsive grids** - Use `repeat(auto-fit, minmax(280px, 1fr))`

8. **Card variants** - `elevated` for important content, `glass` for overlays

---

## 📱 Responsive Design

All components are responsive by default. For custom layouts:

```css
@media (max-width: 768px) {
  .my-grid {
    grid-template-columns: 1fr;
  }
}
```

---

## 🎯 Next Steps

1. **Check out the examples:**
   - `frontend/src/app/(admin)/super-admin/dashboard/page-new.tsx`
   - `frontend/src/app/(admin)/restaurant/dashboard/page-new.tsx`

2. **Read the full docs:**
   - [Design System Documentation](./DESIGN_SYSTEM.md)
   - [Implementation Guide](./IMPLEMENTATION_GUIDE.md)

3. **Start migrating:**
   - Replace old components with new ones
   - Add AdminLayout to your pages
   - Update charts with AnimatedChart wrapper

---

## 🆘 Need Help?

- Check [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for component API
- Check [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md) for migration steps
- Look at example implementations in `page-new.tsx` files

---

**Happy building! 🚀**
