# 🚀 Implementation Guide - Modern SaaS Design System

This guide will walk you through implementing the new design system across your entire application.

## 📋 Implementation Checklist

### ✅ Phase 1: Foundation (COMPLETED)

- [x] Theme system with CSS variables
- [x] ThemeContext and ThemeProvider
- [x] ThemeToggle component
- [x] Updated globals.css with theme imports
- [x] Root layout wrapped with ThemeProvider

### 🔄 Phase 2: Component Library (COMPLETED)

- [x] Button component
- [x] Card component family
- [x] Input & Textarea components
- [x] Select component
- [x] Badge component
- [x] StatsCard component
- [x] Loading & Skeleton components
- [x] ChartCard component
- [x] AnimatedChart wrapper
- [x] AdminLayout component

### 📝 Phase 3: Migration Tasks (TODO)

#### Task 1: Update Super Admin Dashboard

**File:** `frontend/src/app/(admin)/super-admin/dashboard/page.tsx`

**Action:** Replace with the new implementation

```bash
# Backup old file
mv frontend/src/app/(admin)/super-admin/dashboard/page.tsx frontend/src/app/(admin)/super-admin/dashboard/page.old.tsx

# Use new implementation
mv frontend/src/app/(admin)/super-admin/dashboard/page-new.tsx frontend/src/app/(admin)/super-admin/dashboard/page.tsx
```

#### Task 2: Update Restaurant Admin Dashboard

**File:** `frontend/src/app/(admin)/restaurant/dashboard/page.tsx`

**Action:** Replace with the new implementation

```bash
# Backup old file
mv frontend/src/app/(admin)/restaurant/dashboard/page.tsx frontend/src/app/(admin)/restaurant/dashboard/page.old.tsx

# Use new implementation
mv frontend/src/app/(admin)/restaurant/dashboard/page-new.tsx frontend/src/app/(admin)/restaurant/dashboard/page.tsx
```

#### Task 3: Update Super Admin Layout

**File:** `frontend/src/app/(admin)/super-admin/layout.tsx`

**Before:**
```tsx
export default function SuperAdminLayout({ children }) {
  return (
    <div>
      <nav>...</nav>
      {children}
    </div>
  );
}
```

**After:**
```tsx
import AdminLayout from "@/components/layout/AdminLayout";
import SuperAdminSidebar from "@/components/super-admin/Sidebar";

export default function SuperAdminLayout({ children }) {
  return (
    <AdminLayout sidebar={<SuperAdminSidebar />}>
      {children}
    </AdminLayout>
  );
}
```

#### Task 4: Update Restaurant Admin Layout

**File:** `frontend/src/app/(admin)/restaurant/layout.tsx`

Similar to Task 3, wrap with AdminLayout.

#### Task 5: Refactor Existing Components

Update these component files to use the new UI library:

1. **StatsCard** - `frontend/src/components/super-admin/StatsCard.tsx`
   ```tsx
   // Replace with:
   export { default } from "@/components/ui/StatsCard";
   ```

2. **StatsGrid** - `frontend/src/components/super-admin/StatsGrid.tsx`
   ```tsx
   import { StatsCard } from "@/components/ui";
   
   export default function StatsGrid({ kpis }) {
     return (
       <div className="stats-grid stagger-children">
         <StatsCard
           title="Total Revenue"
           value={`$${kpis.totalRevenue.toLocaleString()}`}
           icon={<RevenueIcon />}
           variant="gradient"
           color="primary"
         />
         {/* ... more stats */}
       </div>
     );
   }
   ```

3. **OrdersChart** - `frontend/src/components/super-admin/OrdersChart.tsx`
   ```tsx
   import ChartCard from "@/components/ui/ChartCard";
   import AnimatedChart, { useChartColors, customTooltipStyles } from "@/components/charts/AnimatedChart";
   
   export default function OrdersChart({ data }) {
     const colors = useChartColors();
     
     return (
       <ChartCard title="Orders Overview" description="Daily order volume">
         <AnimatedChart>
           <ResponsiveContainer width="100%" height={300}>
             <BarChart data={data}>
               <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
               <XAxis dataKey="date" stroke="var(--foreground-tertiary)" />
               <YAxis stroke="var(--foreground-tertiary)" />
               <Tooltip {...customTooltipStyles} />
               <Bar dataKey="count" fill={colors.success} radius={[8, 8, 0, 0]} />
             </BarChart>
           </ResponsiveContainer>
         </AnimatedChart>
       </ChartCard>
     );
   }
   ```

4. **RevenueChart** - Similar to OrdersChart
5. **RestaurantPerformanceChart** - Similar pattern
6. **TopItemsChart** - Similar pattern

#### Task 6: Update Other Admin Pages

Apply the same pattern to:

- `frontend/src/app/(admin)/super-admin/restaurants/page.tsx`
- `frontend/src/app/(admin)/super-admin/admins/page.tsx`
- `frontend/src/app/(admin)/super-admin/users/page.tsx`
- `frontend/src/app/(admin)/restaurant/menu/page.tsx`
- `frontend/src/app/(admin)/restaurant/tables/page.tsx`
- `frontend/src/app/(admin)/restaurant/orders/page.tsx`

**Pattern:**
```tsx
import AdminLayout from "@/components/layout/AdminLayout";
import { Button, Card, Badge, Input } from "@/components/ui";

export default function MyPage() {
  return (
    <AdminLayout
      title="Page Title"
      subtitle="Page description"
      actions={<Button>Action</Button>}
    >
      <div className="stagger-children">
        {/* Your content with new components */}
      </div>
    </AdminLayout>
  );
}
```

---

## 🎨 Styling Patterns

### Grid Layouts

```tsx
<div className="stats-grid stagger-children">
  {/* Stats cards */}
</div>

<style jsx>{`
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }
`}</style>
```

### Content Sections

```tsx
<div className="content-section">
  <h2 className="section-title">Section Title</h2>
  <div className="section-content">
    {/* Content */}
  </div>
</div>

<style jsx>{`
  .content-section {
    margin-bottom: 2rem;
  }
  
  .section-title {
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--foreground);
    margin-bottom: 1rem;
  }
  
  .section-content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
`}</style>
```

### Tables

```tsx
<Card variant="elevated" padding="none">
  <div className="table-container">
    <table className="data-table">
      <thead>
        <tr>
          <th>Column 1</th>
          <th>Column 2</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Data 1</td>
          <td>Data 2</td>
        </tr>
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

## 🎯 Component Usage Examples

### Forms

```tsx
import { Input, Select, Button, Card } from "@/components/ui";

<Card variant="elevated" padding="lg">
  <form onSubmit={handleSubmit}>
    <div className="form-grid">
      <Input
        label="Name"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        icon={<UserIcon />}
      />
      
      <Input
        label="Email"
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        icon={<EmailIcon />}
      />
      
      <Select
        label="Role"
        options={roleOptions}
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      
      <div className="form-actions">
        <Button type="submit" variant="primary">
          Save
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  </form>
</Card>

<style jsx>{`
  .form-grid {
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

### Status Badges

```tsx
import { Badge } from "@/components/ui";

function getStatusBadge(status: string) {
  const variants = {
    active: "success",
    pending: "warning",
    inactive: "error",
    draft: "default",
  };
  
  return (
    <Badge variant={variants[status] || "default"}>
      {status}
    </Badge>
  );
}
```

### Action Buttons

```tsx
import { Button } from "@/components/ui";

<div className="action-buttons">
  <Button
    variant="primary"
    icon={<PlusIcon />}
    onClick={handleAdd}
  >
    Add New
  </Button>
  
  <Button
    variant="outline"
    icon={<RefreshIcon />}
    onClick={handleRefresh}
    loading={isRefreshing}
  >
    Refresh
  </Button>
  
  <Button
    variant="ghost"
    icon={<DownloadIcon />}
    onClick={handleExport}
  >
    Export
  </Button>
</div>

<style jsx>{`
  .action-buttons {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
  }
`}</style>
```

---

## 📊 Chart Customization

### Custom Colors

```tsx
import { useChartColors } from "@/components/charts/AnimatedChart";

function MyChart() {
  const colors = useChartColors();
  
  return (
    <BarChart data={data}>
      <Bar dataKey="value1" fill={colors.primary} />
      <Bar dataKey="value2" fill={colors.success} />
      <Bar dataKey="value3" fill={colors.warning} />
    </BarChart>
  );
}
```

### Multiple Series

```tsx
<LineChart data={data}>
  <ChartGradients />
  <Line
    type="monotone"
    dataKey="series1"
    stroke={colors.primary}
    strokeWidth={2}
  />
  <Line
    type="monotone"
    dataKey="series2"
    stroke={colors.secondary}
    strokeWidth={2}
  />
</LineChart>
```

### Responsive Charts

```tsx
<ResponsiveContainer width="100%" height={300}>
  <AreaChart data={data}>
    {/* Chart content */}
  </AreaChart>
</ResponsiveContainer>
```

---

## 🔧 Customization

### Changing Theme Colors

Edit `frontend/src/styles/theme.css`:

```css
:root {
  /* Change primary color */
  --primary-500: #your-color;
  --primary-600: #your-darker-color;
  
  /* Change gradient */
  --gradient-primary: linear-gradient(135deg, #color1 0%, #color2 100%);
}
```

### Adding New Components

1. Create component in `frontend/src/components/ui/`
2. Export from `frontend/src/components/ui/index.ts`
3. Use CSS variables for theming
4. Add TypeScript types

Example:
```tsx
// frontend/src/components/ui/Alert.tsx
export interface AlertProps {
  variant?: "info" | "success" | "warning" | "error";
  children: React.ReactNode;
}

export default function Alert({ variant = "info", children }: AlertProps) {
  return (
    <div className={`alert alert-${variant}`}>
      {children}
      <style jsx>{`
        .alert {
          padding: 1rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
        }
        
        .alert-info {
          background: var(--accent-50);
          color: var(--accent-700);
        }
        
        /* ... other variants */
      `}</style>
    </div>
  );
}
```

---

## 🐛 Troubleshooting

### Theme not applying

1. Check that ThemeProvider wraps your app in `layout.tsx`
2. Verify `suppressHydrationWarning` is on `<html>` and `<body>`
3. Clear browser cache and localStorage

### Components not styled

1. Ensure `globals.css` imports `theme.css`
2. Check that CSS variables are defined
3. Verify component is using correct class names

### Charts not animating

1. Wrap chart with `<AnimatedChart>`
2. Set `animationDuration` on chart elements
3. Check that `ResponsiveContainer` has proper dimensions

---

## 📚 Resources

- [Design System Documentation](./DESIGN_SYSTEM.md)
- [Recharts Documentation](https://recharts.org/)
- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

## ✅ Testing Checklist

After implementation, test:

- [ ] Light/Dark theme toggle works
- [ ] Theme persists on page reload
- [ ] All components render correctly
- [ ] Charts animate on load
- [ ] Responsive design works on mobile
- [ ] Hover effects work
- [ ] Loading states display properly
- [ ] Forms validate correctly
- [ ] Buttons show loading state
- [ ] Tables are scrollable on mobile

---

**Need help? Check the example implementations in `page-new.tsx` files!**
