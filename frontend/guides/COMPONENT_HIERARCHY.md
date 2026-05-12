# 🏗️ Component Hierarchy & Architecture

Visual guide to understanding how components work together in the design system.

---

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Root Layout                          │
│                   (app/layout.tsx)                       │
│  ┌───────────────────────────────────────────────────┐  │
│  │              ThemeProvider                        │  │
│  │          (context/ThemeContext.tsx)               │  │
│  │  ┌─────────────────────────────────────────────┐ │  │
│  │  │           Page Components                   │ │  │
│  │  │     (AdminLayout + Content)                 │ │  │
│  │  └─────────────────────────────────────────────┘ │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 🎭 Theme System Flow

```
┌──────────────────┐
│  ThemeProvider   │ ← Wraps entire app
└────────┬─────────┘
         │
         ├─→ Manages theme state (light/dark)
         ├─→ Persists to localStorage
         ├─→ Sets data-theme attribute on <html>
         │
         ▼
┌──────────────────┐
│   CSS Variables  │ ← Defined in theme.css
└────────┬─────────┘
         │
         ├─→ :root { --primary-500: ... }
         ├─→ [data-theme="dark"] { ... }
         │
         ▼
┌──────────────────┐
│   Components     │ ← Use CSS variables
└────────┬─────────┘
         │
         └─→ background: var(--surface)
             color: var(--foreground)
```

---

## 📐 AdminLayout Structure

```
┌─────────────────────────────────────────────────────────┐
│                      AdminLayout                         │
├─────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌────────────────────────────────────┐  │
│  │          │  │         Header (Sticky)            │  │
│  │          │  ├────────────────────────────────────┤  │
│  │ Sidebar  │  │ ┌────────────┐  ┌──────────────┐  │  │
│  │          │  │ │   Title    │  │   Actions    │  │  │
│  │ (Optional│  │ │  Subtitle  │  │ ThemeToggle  │  │  │
│  │          │  │ └────────────┘  └──────────────┘  │  │
│  │          │  └────────────────────────────────────┘  │
│  │          │  ┌────────────────────────────────────┐  │
│  │          │  │                                    │  │
│  │          │  │         Content Area               │  │
│  │          │  │                                    │  │
│  │          │  │  ┌──────────────────────────┐     │  │
│  │          │  │  │   Your Page Content      │     │  │
│  │          │  │  └──────────────────────────┘     │  │
│  │          │  │                                    │  │
│  └──────────┘  └────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 🧩 Component Composition

### StatsCard Breakdown

```
┌─────────────────────────────────────────┐
│              StatsCard                  │
├─────────────────────────────────────────┤
│  ┌─────────────────────────────────┐   │
│  │           Card                  │   │ ← Base component
│  │  (variant="elevated")           │   │
│  ├─────────────────────────────────┤   │
│  │  ┌──────────┐  ┌────────────┐  │   │
│  │  │  Icon    │  │   Title    │  │   │
│  │  │ (Gradient│  │   Value    │  │   │
│  │  │  Circle) │  │  Subtitle  │  │   │
│  │  └──────────┘  └────────────┘  │   │
│  │  ┌──────────────────────────┐  │   │
│  │  │   Trend Indicator        │  │   │
│  │  │  (Badge + Text)          │  │   │
│  │  └──────────────────────────┘  │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

### ChartCard Breakdown

```
┌─────────────────────────────────────────┐
│             ChartCard                   │
├─────────────────────────────────────────┤
│  ┌─────────────────────────────────┐   │
│  │           Card                  │   │ ← Base component
│  │  (variant="elevated")           │   │
│  ├─────────────────────────────────┤   │
│  │  ┌──────────────────────────┐  │   │
│  │  │   CardHeader             │  │   │
│  │  │  ┌────────┐  ┌────────┐  │  │   │
│  │  │  │ Title  │  │ Action │  │  │   │
│  │  │  │ Desc   │  │ Button │  │  │   │
│  │  │  └────────┘  └────────┘  │  │   │
│  │  └──────────────────────────┘  │   │
│  │  ┌──────────────────────────┐  │   │
│  │  │   AnimatedChart          │  │   │
│  │  │  ┌────────────────────┐  │  │   │
│  │  │  │ ResponsiveContainer│  │  │   │
│  │  │  │  ┌──────────────┐  │  │  │   │
│  │  │  │  │ Recharts     │  │  │  │   │
│  │  │  │  │ Component    │  │  │  │   │
│  │  │  │  └──────────────┘  │  │  │   │
│  │  │  └────────────────────┘  │  │   │
│  │  └──────────────────────────┘  │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

---

## 🎨 Component Dependencies

### Button Component

```
Button
├── Uses: CSS variables (--primary-500, --surface, etc.)
├── Variants: primary, secondary, outline, ghost, danger, success
├── States: default, hover, active, disabled, loading
└── Features: icons, loading spinner, sizes
```

### Card Component

```
Card
├── Base: Card
├── Subcomponents:
│   ├── CardHeader
│   ├── CardTitle
│   ├── CardDescription
│   ├── CardContent
│   └── CardFooter
├── Uses: CSS variables (--surface, --border, etc.)
└── Variants: default, bordered, elevated, glass, gradient
```

### Input Component

```
Input
├── Uses: CSS variables (--surface, --border, --foreground)
├── Features:
│   ├── Label
│   ├── Error message
│   ├── Helper text
│   ├── Icon (left/right)
│   └── Validation states
└── Variants: default, error
```

---

## 📊 Chart System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Chart System                          │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌────────────────────────────────────────────────┐    │
│  │           useChartColors Hook                  │    │
│  │  ┌──────────────────────────────────────────┐ │    │
│  │  │ Reads CSS variables from :root           │ │    │
│  │  │ Returns: { primary, secondary, ... }     │ │    │
│  │  │ Updates on theme change                  │ │    │
│  │  └──────────────────────────────────────────┘ │    │
│  └────────────────────────────────────────────────┘    │
│                          │                              │
│                          ▼                              │
│  ┌────────────────────────────────────────────────┐    │
│  │           AnimatedChart Wrapper                │    │
│  │  ┌──────────────────────────────────────────┐ │    │
│  │  │ Handles entrance animations              │ │    │
│  │  │ Configurable delay                       │ │    │
│  │  │ Fade in + slide up effect                │ │    │
│  │  └──────────────────────────────────────────┘ │    │
│  └────────────────────────────────────────────────┘    │
│                          │                              │
│                          ▼                              │
│  ┌────────────────────────────────────────────────┐    │
│  │           Recharts Components                  │    │
│  │  ┌──────────────────────────────────────────┐ │    │
│  │  │ AreaChart, BarChart, LineChart, etc.    │ │    │
│  │  │ Uses colors from useChartColors()        │ │    │
│  │  │ Uses ChartGradients for fills            │ │    │
│  │  │ Uses customTooltipStyles                 │ │    │
│  │  └──────────────────────────────────────────┘ │    │
│  └────────────────────────────────────────────────┘    │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 🎬 Animation Flow

```
Page Load
    │
    ▼
┌─────────────────┐
│ stagger-children│ ← Parent container
└────────┬────────┘
         │
         ├─→ Child 1 (delay: 0ms)    ─┐
         ├─→ Child 2 (delay: 50ms)   ─┤
         ├─→ Child 3 (delay: 100ms)  ─┼─→ animate-slide-up
         ├─→ Child 4 (delay: 150ms)  ─┤
         └─→ Child 5 (delay: 200ms)  ─┘
                │
                ▼
         Smooth entrance
         (opacity 0→1, translateY 20px→0)
```

---

## 🔄 State Management Flow

### Theme State

```
User clicks ThemeToggle
         │
         ▼
┌──────────────────┐
│  toggleTheme()   │
└────────┬─────────┘
         │
         ├─→ Update state (light ↔ dark)
         ├─→ Save to localStorage
         ├─→ Set data-theme attribute
         │
         ▼
┌──────────────────┐
│  CSS Variables   │ ← Automatically update
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  Components      │ ← Re-render with new colors
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  Charts          │ ← useChartColors() updates
└──────────────────┘
```

---

## 📦 Import Patterns

### Centralized UI Imports

```tsx
// ✅ Good - Import from index
import { Button, Card, Input, Badge } from "@/components/ui";

// ❌ Avoid - Direct imports
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
```

### Layout Imports

```tsx
// Layout components
import AdminLayout from "@/components/layout/AdminLayout";

// Theme
import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "@/context/ThemeContext";

// Charts
import AnimatedChart, { 
  useChartColors,
  ChartGradients,
  customTooltipStyles 
} from "@/components/charts/AnimatedChart";
```

---

## 🎯 Component Usage Hierarchy

### Typical Page Structure

```
AdminLayout
├── Header (automatic)
│   ├── Title
│   ├── Subtitle
│   ├── Actions
│   └── ThemeToggle (automatic)
│
└── Content
    ├── Stats Grid
    │   ├── StatsCard
    │   ├── StatsCard
    │   ├── StatsCard
    │   └── StatsCard
    │
    ├── Charts Section
    │   ├── ChartCard
    │   │   └── AnimatedChart
    │   │       └── ResponsiveContainer
    │   │           └── AreaChart
    │   │
    │   └── ChartCard
    │       └── AnimatedChart
    │           └── ResponsiveContainer
    │               └── BarChart
    │
    └── Data Section
        └── Card
            └── Table
```

---

## 🔧 Customization Points

### Where to Customize

```
Theme Colors
└── src/styles/theme.css
    ├── :root { ... }           ← Light mode colors
    └── [data-theme="dark"] { } ← Dark mode colors

Component Styles
└── src/components/ui/
    ├── Button.tsx    ← Button variants & sizes
    ├── Card.tsx      ← Card variants & padding
    └── StatsCard.tsx ← Stats card layouts

Layout
└── src/components/layout/
    └── AdminLayout.tsx ← Page structure

Animations
└── src/styles/theme.css
    └── @keyframes { } ← Animation definitions
```

---

## 📊 Data Flow

### Dashboard Data Flow

```
API Call
    │
    ▼
┌─────────────────┐
│  fetchAnalytics │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   State Update  │
└────────┬────────┘
         │
         ├─→ KPIs → StatsCard components
         ├─→ Chart Data → ChartCard components
         └─→ Table Data → Table component
                │
                ▼
         ┌──────────────┐
         │  Components  │ ← Render with data
         └──────────────┘
```

---

## 🎨 Styling Layers

```
Layer 1: CSS Variables (theme.css)
    │
    ├─→ Colors, spacing, shadows, etc.
    │
    ▼
Layer 2: Component Styles (styled-jsx)
    │
    ├─→ Use CSS variables
    ├─→ Component-specific styles
    │
    ▼
Layer 3: Utility Classes (globals.css)
    │
    ├─→ Animations
    ├─→ Hover effects
    ├─→ Layout helpers
    │
    ▼
Layer 4: Inline Styles (when needed)
    │
    └─→ Dynamic styles based on props
```

---

## 🚀 Performance Optimization

### Component Rendering

```
Parent Component
    │
    ├─→ Memoized children (React.memo)
    ├─→ Stable callbacks (useCallback)
    ├─→ Optimized state (useState)
    │
    ▼
Child Components
    │
    ├─→ Only re-render when props change
    ├─→ CSS animations (GPU-accelerated)
    └─→ Lazy loading (when applicable)
```

---

## 📱 Responsive Behavior

```
Desktop (>768px)
├── Full AdminLayout with sidebar
├── Multi-column grids
└── All features visible

Tablet (768px)
├── AdminLayout without sidebar
├── 2-column grids
└── Optimized spacing

Mobile (<768px)
├── Single column layout
├── Stacked components
└── Touch-optimized interactions
```

---

**Understanding this hierarchy helps you build and customize effectively! 🏗️**
