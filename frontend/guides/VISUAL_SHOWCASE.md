# 🎨 Visual Showcase - Design System Components

A visual guide to all components and their variants.

---

## 🎭 Theme Modes

### Light Mode
```
Background: White (#ffffff)
Text: Dark Gray (#111827)
Surface: White with subtle shadows
Borders: Light Gray (#e5e7eb)
Primary: Purple (#8b5cf6)
```

### Dark Mode
```
Background: Very Dark (#0a0a0a)
Text: Light Gray (#f9fafb)
Surface: Dark Gray (#111827)
Borders: Medium Gray (#374151)
Primary: Light Purple (#a78bfa)
```

---

## 🔘 Button Component

### Variants

**Primary** (Purple Gradient)
```tsx
<Button variant="primary">Primary Button</Button>
```
- Background: Purple → Cyan gradient
- Text: White
- Shadow: Subtle
- Hover: Lifts up, stronger shadow

**Secondary** (Surface)
```tsx
<Button variant="secondary">Secondary Button</Button>
```
- Background: Surface color
- Text: Foreground color
- Border: 1px solid
- Hover: Background changes

**Outline** (Transparent)
```tsx
<Button variant="outline">Outline Button</Button>
```
- Background: Transparent
- Text: Primary color
- Border: Primary color
- Hover: Light primary background

**Ghost** (Minimal)
```tsx
<Button variant="ghost">Ghost Button</Button>
```
- Background: Transparent
- Text: Foreground color
- No border
- Hover: Surface background

**Success** (Green)
```tsx
<Button variant="success">Success Button</Button>
```
- Background: Green (#22c55e)
- Text: White
- Hover: Darker green

**Danger** (Red)
```tsx
<Button variant="danger">Danger Button</Button>
```
- Background: Red (#ef4444)
- Text: White
- Hover: Darker red

### Sizes

**Small** (36px height)
```tsx
<Button size="sm">Small</Button>
```

**Medium** (42px height) - Default
```tsx
<Button size="md">Medium</Button>
```

**Large** (48px height)
```tsx
<Button size="lg">Large</Button>
```

### States

**Loading**
```tsx
<Button loading>Loading...</Button>
```
- Shows spinner
- Disabled interaction
- Cursor: wait

**Disabled**
```tsx
<Button disabled>Disabled</Button>
```
- Opacity: 50%
- Cursor: not-allowed
- No hover effects

**With Icon**
```tsx
<Button icon={<PlusIcon />} iconPosition="left">
  Add New
</Button>
```

---

## 🎴 Card Component

### Variants

**Default** (Basic)
```tsx
<Card variant="default">Content</Card>
```
- Background: Surface
- Shadow: Basic
- Border: None

**Bordered**
```tsx
<Card variant="bordered">Content</Card>
```
- Background: Surface
- Border: 1px solid
- No shadow

**Elevated** (Recommended)
```tsx
<Card variant="elevated">Content</Card>
```
- Background: Surface
- Shadow: Large
- Hover: Lifts up

**Glass** (Glassmorphism)
```tsx
<Card variant="glass">Content</Card>
```
- Background: Semi-transparent
- Backdrop blur: 10px
- Border: Semi-transparent

**Gradient**
```tsx
<Card variant="gradient">Content</Card>
```
- Background: Purple → Cyan gradient
- Text: White
- Shadow: Medium

### Padding

```tsx
<Card padding="none">No padding</Card>
<Card padding="sm">Small padding (1rem)</Card>
<Card padding="md">Medium padding (1.5rem)</Card>
<Card padding="lg">Large padding (2rem)</Card>
```

### With Subcomponents

```tsx
<Card variant="elevated" padding="lg">
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description text</CardDescription>
  </CardHeader>
  <CardContent>
    Main content goes here
  </CardContent>
  <CardFooter>
    Footer content or actions
  </CardFooter>
</Card>
```

---

## 📊 StatsCard Component

### Default Variant
```tsx
<StatsCard
  title="Total Revenue"
  value="$45,231"
  subtitle="Last 30 days"
/>
```
- White/Dark background
- Basic shadow
- Clean layout

### Gradient Variant (Recommended)
```tsx
<StatsCard
  title="Total Revenue"
  value="$45,231"
  icon={<DollarIcon />}
  trend={{ value: 12.5, isPositive: true }}
  variant="gradient"
  color="primary"
/>
```
- Gradient icon background
- Animated icon on hover
- Trend indicator with badge

### Glass Variant
```tsx
<StatsCard
  title="Total Revenue"
  value="$45,231"
  variant="glass"
/>
```
- Semi-transparent background
- Backdrop blur effect
- Modern look

### Colors

**Primary** (Purple)
```tsx
<StatsCard color="primary" variant="gradient" />
```

**Success** (Green)
```tsx
<StatsCard color="success" variant="gradient" />
```

**Warning** (Orange)
```tsx
<StatsCard color="warning" variant="gradient" />
```

**Error** (Red)
```tsx
<StatsCard color="error" variant="gradient" />
```

**Info** (Teal)
```tsx
<StatsCard color="info" variant="gradient" />
```

### With Trend

**Positive Trend** (Green badge with up arrow)
```tsx
<StatsCard
  trend={{ value: 12.5, isPositive: true }}
/>
```

**Negative Trend** (Red badge with down arrow)
```tsx
<StatsCard
  trend={{ value: 8.3, isPositive: false }}
/>
```

---

## 🏷️ Badge Component

### Variants

**Default** (Gray)
```tsx
<Badge variant="default">Default</Badge>
```

**Primary** (Purple)
```tsx
<Badge variant="primary">Primary</Badge>
```

**Success** (Green)
```tsx
<Badge variant="success">Active</Badge>
```

**Warning** (Orange)
```tsx
<Badge variant="warning">Pending</Badge>
```

**Error** (Red)
```tsx
<Badge variant="error">Failed</Badge>
```

**Info** (Cyan)
```tsx
<Badge variant="info">Info</Badge>
```

**Outline** (Transparent)
```tsx
<Badge variant="outline">Outline</Badge>
```

### Sizes

```tsx
<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>
```

### With Dot Indicator

```tsx
<Badge variant="success" dot>Live</Badge>
<Badge variant="warning" dot>Pending</Badge>
```
- Animated pulsing dot
- Indicates active/live status

---

## 📝 Input Component

### Basic Input
```tsx
<Input
  label="Email"
  placeholder="Enter your email"
  type="email"
/>
```

### With Error
```tsx
<Input
  label="Email"
  value={email}
  error="Invalid email address"
/>
```
- Red border
- Error message below
- Red focus ring

### With Helper Text
```tsx
<Input
  label="Username"
  helperText="Must be 3-20 characters"
/>
```

### With Icon
```tsx
<Input
  label="Search"
  icon={<SearchIcon />}
  iconPosition="left"
  placeholder="Search..."
/>
```

### Textarea
```tsx
<Textarea
  label="Description"
  placeholder="Enter description"
  rows={4}
/>
```

---

## 📋 Select Component

```tsx
<Select
  label="Category"
  options={[
    { value: "1", label: "Option 1" },
    { value: "2", label: "Option 2" },
    { value: "3", label: "Option 3" },
  ]}
  value={selected}
  onChange={(e) => setSelected(e.target.value)}
/>
```

Features:
- Custom styled dropdown
- Animated arrow icon
- Matches input styling
- Supports error and helper text

---

## 📊 ChartCard Component

```tsx
<ChartCard
  title="Revenue Trend"
  description="Last 30 days"
  action={<Select options={periods} />}
>
  <ResponsiveContainer width="100%" height={300}>
    <AreaChart data={data}>
      {/* Chart content */}
    </AreaChart>
  </ResponsiveContainer>
</ChartCard>
```

Features:
- Card wrapper for charts
- Title and description
- Optional action button/select
- Loading state support
- Consistent styling

---

## 🎬 AnimatedChart Component

```tsx
<AnimatedChart delay={100}>
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={data}>
      {/* Chart content */}
    </BarChart>
  </ResponsiveContainer>
</AnimatedChart>
```

Features:
- Fade in + slide up animation
- Configurable delay
- Smooth entrance
- Works with all Recharts components

---

## 🔄 Loading Component

### Default Loading
```tsx
<Loading text="Loading data..." />
```

### Sizes
```tsx
<Loading size="sm" />
<Loading size="md" />
<Loading size="lg" />
```

### Full Screen
```tsx
<Loading fullScreen text="Loading..." />
```

### Skeleton
```tsx
<Skeleton width="100%" height="20px" />
<Skeleton width="200px" height="40px" />
```

---

## 📐 AdminLayout Component

```tsx
<AdminLayout
  title="Dashboard"
  subtitle="Welcome back!"
  actions={
    <>
      <Badge variant="success" dot>Live</Badge>
      <Button variant="primary">Add New</Button>
    </>
  }
  sidebar={<MySidebar />}
>
  {/* Page content */}
</AdminLayout>
```

Features:
- Sticky header with gradient title
- Theme toggle (automatic)
- Optional sidebar
- Action buttons area
- Responsive design
- Consistent spacing

---

## 🎨 Animation Classes

### Entrance Animations

**Fade In**
```tsx
<div className="animate-fade-in">
  Fades in smoothly
</div>
```

**Slide Up**
```tsx
<div className="animate-slide-up">
  Slides up from bottom
</div>
```

**Slide Down**
```tsx
<div className="animate-slide-down">
  Slides down from top
</div>
```

**Scale In**
```tsx
<div className="animate-scale-in">
  Scales up from 95%
</div>
```

**Pulse**
```tsx
<div className="animate-pulse">
  Pulses opacity
</div>
```

### Stagger Children

```tsx
<div className="stagger-children">
  <div>Item 1 (0ms delay)</div>
  <div>Item 2 (50ms delay)</div>
  <div>Item 3 (100ms delay)</div>
  <div>Item 4 (150ms delay)</div>
</div>
```

### Hover Effects

**Lift**
```tsx
<div className="hover-lift">
  Lifts up on hover
</div>
```

**Glow**
```tsx
<div className="hover-glow">
  Glows on hover
</div>
```

### Utility Classes

**Glass Effect**
```tsx
<div className="glass-effect">
  Glassmorphism background
</div>
```

**Gradient Text**
```tsx
<h1 className="gradient-text">
  Purple to Cyan gradient
</h1>
```

---

## 📊 Chart Examples

### Area Chart with Gradient

```tsx
<ChartCard title="Revenue Trend">
  <AnimatedChart>
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <ChartGradients />
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="date" stroke="var(--foreground-tertiary)" />
        <YAxis stroke="var(--foreground-tertiary)" />
        <Tooltip {...customTooltipStyles} />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke={colors.primary}
          fill="url(#gradientPrimary)"
          strokeWidth={3}
        />
      </AreaChart>
    </ResponsiveContainer>
  </AnimatedChart>
</ChartCard>
```

### Bar Chart

```tsx
<ChartCard title="Orders">
  <AnimatedChart delay={100}>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="date" stroke="var(--foreground-tertiary)" />
        <YAxis stroke="var(--foreground-tertiary)" />
        <Tooltip {...customTooltipStyles} />
        <Bar
          dataKey="count"
          fill={colors.success}
          radius={[8, 8, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  </AnimatedChart>
</ChartCard>
```

### Horizontal Bar Chart

```tsx
<ChartCard title="Top Items">
  <AnimatedChart delay={200}>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis type="number" stroke="var(--foreground-tertiary)" />
        <YAxis
          type="category"
          dataKey="name"
          stroke="var(--foreground-tertiary)"
          width={120}
        />
        <Tooltip {...customTooltipStyles} />
        <Bar
          dataKey="value"
          fill={colors.warning}
          radius={[0, 8, 8, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  </AnimatedChart>
</ChartCard>
```

---

## 🎯 Layout Patterns

### Stats Grid

```tsx
<div className="stats-grid stagger-children">
  <StatsCard {...} />
  <StatsCard {...} />
  <StatsCard {...} />
  <StatsCard {...} />
</div>

<style jsx>{`
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }
`}</style>
```

### Two Column Layout

```tsx
<div className="two-column">
  <div className="column">
    <ChartCard {...} />
  </div>
  <div className="column">
    <ChartCard {...} />
  </div>
</div>

<style jsx>{`
  .two-column {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
    gap: 2rem;
  }
`}</style>
```

### Content Sections

```tsx
<div className="content-sections">
  <section className="section">
    <h2 className="section-title">Section 1</h2>
    <div className="section-content">
      {/* Content */}
    </div>
  </section>
  
  <section className="section">
    <h2 className="section-title">Section 2</h2>
    <div className="section-content">
      {/* Content */}
    </div>
  </section>
</div>

<style jsx>{`
  .content-sections {
    display: flex;
    flex-direction: column;
    gap: 3rem;
  }
  
  .section-title {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 1.5rem;
    color: var(--foreground);
  }
  
  .section-content {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
`}</style>
```

---

## 🎨 Color Usage Examples

### Primary Actions
```tsx
<Button variant="primary">Primary Action</Button>
<Badge variant="primary">Primary</Badge>
<StatsCard color="primary" variant="gradient" />
```

### Success States
```tsx
<Button variant="success">Success</Button>
<Badge variant="success">Active</Badge>
<StatsCard color="success" variant="gradient" />
```

### Warning States
```tsx
<Button variant="warning">Warning</Button>
<Badge variant="warning">Pending</Badge>
<StatsCard color="warning" variant="gradient" />
```

### Error States
```tsx
<Button variant="danger">Delete</Button>
<Badge variant="error">Failed</Badge>
<Input error="Invalid input" />
```

---

**This visual guide shows all component variants and usage patterns! 🎨**
