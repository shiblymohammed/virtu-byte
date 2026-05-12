# 🎨 Color Palette Reference

Complete color system for the Modern SaaS Design System.

---

## 🟣 Primary Colors (Purple)

Used for: Primary actions, links, focus states, brand elements

```css
--primary-50:  #f5f3ff  /* Very light purple - backgrounds */
--primary-100: #ede9fe  /* Light purple - hover states */
--primary-200: #ddd6fe  /* Lighter purple */
--primary-300: #c4b5fd  /* Light purple */
--primary-400: #a78bfa  /* Medium-light purple */
--primary-500: #8b5cf6  /* Main purple - primary color */
--primary-600: #7c3aed  /* Medium-dark purple */
--primary-700: #6d28d9  /* Dark purple */
--primary-800: #5b21b6  /* Darker purple */
--primary-900: #4c1d95  /* Very dark purple */
```

**Usage:**
- Buttons: `--primary-500`, `--primary-600`
- Badges: `--primary-100` (bg), `--primary-700` (text)
- Charts: `--primary-500`

---

## 🔵 Accent Colors (Cyan/Teal)

Used for: Secondary actions, info states, complementary elements

```css
--accent-50:  #ecfeff  /* Very light cyan */
--accent-100: #cffafe  /* Light cyan */
--accent-200: #a5f3fc  /* Lighter cyan */
--accent-300: #67e8f9  /* Light cyan */
--accent-400: #22d3ee  /* Medium-light cyan */
--accent-500: #06b6d4  /* Main cyan - accent color */
--accent-600: #0891b2  /* Medium-dark cyan */
--accent-700: #0e7490  /* Dark cyan */
--accent-800: #155e75  /* Darker cyan */
--accent-900: #164e63  /* Very dark cyan */
```

**Usage:**
- Info badges: `--accent-100` (bg), `--accent-700` (text)
- Charts: `--accent-500`
- Highlights: `--accent-400`

---

## 🟢 Success Colors (Green)

Used for: Success states, positive trends, confirmations

```css
--success-50:  #f0fdf4  /* Very light green */
--success-100: #dcfce7  /* Light green */
--success-500: #22c55e  /* Main green - success color */
--success-600: #16a34a  /* Medium-dark green */
--success-700: #15803d  /* Dark green */
```

**Usage:**
- Success buttons: `--success-500`
- Success badges: `--success-100` (bg), `--success-700` (text)
- Positive trends: `--success-500`
- Charts: `--success-500`

---

## 🟡 Warning Colors (Orange)

Used for: Warning states, pending status, caution indicators

```css
--warning-50:  #fffbeb  /* Very light orange */
--warning-100: #fef3c7  /* Light orange */
--warning-500: #f59e0b  /* Main orange - warning color */
--warning-600: #d97706  /* Medium-dark orange */
--warning-700: #b45309  /* Dark orange */
```

**Usage:**
- Warning buttons: `--warning-500`
- Warning badges: `--warning-100` (bg), `--warning-700` (text)
- Pending states: `--warning-500`
- Charts: `--warning-500`

---

## 🔴 Error Colors (Red)

Used for: Error states, negative trends, destructive actions

```css
--error-50:  #fef2f2  /* Very light red */
--error-100: #fee2e2  /* Light red */
--error-500: #ef4444  /* Main red - error color */
--error-600: #dc2626  /* Medium-dark red */
--error-700: #b91c1c  /* Dark red */
```

**Usage:**
- Error buttons: `--error-500`
- Error badges: `--error-100` (bg), `--error-700` (text)
- Negative trends: `--error-500`
- Form errors: `--error-500`
- Charts: `--error-500`

---

## ⚫ Neutral Colors (Gray)

Used for: Text, borders, backgrounds, UI elements

```css
--gray-50:  #f9fafb  /* Very light gray - backgrounds */
--gray-100: #f3f4f6  /* Light gray - secondary backgrounds */
--gray-200: #e5e7eb  /* Lighter gray - borders */
--gray-300: #d1d5db  /* Light gray - borders */
--gray-400: #9ca3af  /* Medium-light gray - disabled text */
--gray-500: #6b7280  /* Medium gray - secondary text */
--gray-600: #4b5563  /* Medium-dark gray - text */
--gray-700: #374151  /* Dark gray - text */
--gray-800: #1f2937  /* Darker gray - headings */
--gray-900: #111827  /* Very dark gray - primary text */
```

**Usage:**
- Text: `--gray-900`, `--gray-600`, `--gray-500`
- Borders: `--gray-200`, `--gray-300`
- Backgrounds: `--gray-50`, `--gray-100`
- Disabled states: `--gray-400`

---

## 🎨 Semantic Tokens

### Light Mode

```css
/* Backgrounds */
--background: #ffffff           /* Main background */
--background-secondary: #f9fafb /* Secondary background */
--background-tertiary: #f3f4f6  /* Tertiary background */

/* Surfaces */
--surface: #ffffff              /* Card/panel background */
--surface-hover: #f9fafb        /* Hover state */
--surface-active: #f3f4f6       /* Active state */

/* Text */
--foreground: #111827           /* Primary text */
--foreground-secondary: #4b5563 /* Secondary text */
--foreground-tertiary: #9ca3af  /* Tertiary text */

/* Borders */
--border: #e5e7eb               /* Default border */
--border-hover: #d1d5db         /* Hover border */
--border-focus: #8b5cf6         /* Focus border (primary) */
```

### Dark Mode

```css
/* Backgrounds */
--background: #0a0a0a           /* Main background */
--background-secondary: #111827 /* Secondary background */
--background-tertiary: #1f2937  /* Tertiary background */

/* Surfaces */
--surface: #111827              /* Card/panel background */
--surface-hover: #1f2937        /* Hover state */
--surface-active: #374151       /* Active state */

/* Text */
--foreground: #f9fafb           /* Primary text */
--foreground-secondary: #d1d5db /* Secondary text */
--foreground-tertiary: #9ca3af  /* Tertiary text */

/* Borders */
--border: #374151               /* Default border */
--border-hover: #4b5563         /* Hover border */
--border-focus: #a78bfa         /* Focus border (lighter primary) */
```

---

## 🌈 Gradients

### Primary Gradient
```css
--gradient-primary: linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)
```
Purple to Cyan - Used for primary buttons, hero sections

### Success Gradient
```css
--gradient-success: linear-gradient(135deg, #22c55e 0%, #10b981 100%)
```
Green to Emerald - Used for success states

### Warning Gradient
```css
--gradient-warning: linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)
```
Orange to Red - Used for warning/alert states

### Purple Gradient
```css
--gradient-purple: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)
```
Light to Medium Purple - Alternative primary gradient

### Blue Gradient
```css
--gradient-blue: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)
```
Light to Medium Blue - Cool accent gradient

### Teal Gradient
```css
--gradient-teal: linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%)
```
Light to Medium Teal - Fresh accent gradient

---

## 📊 Chart Colors

### Light Mode
```css
--chart-1: #8b5cf6  /* Purple */
--chart-2: #06b6d4  /* Cyan */
--chart-3: #22c55e  /* Green */
--chart-4: #f59e0b  /* Orange */
--chart-5: #ef4444  /* Red */
--chart-6: #ec4899  /* Pink */
```

### Dark Mode
```css
--chart-1: #a78bfa  /* Lighter Purple */
--chart-2: #22d3ee  /* Lighter Cyan */
--chart-3: #34d399  /* Lighter Green */
--chart-4: #fbbf24  /* Lighter Orange */
--chart-5: #f87171  /* Lighter Red */
--chart-6: #f472b6  /* Lighter Pink */
```

**Usage in Recharts:**
```tsx
const colors = useChartColors();

<Bar dataKey="value1" fill={colors.primary} />
<Bar dataKey="value2" fill={colors.secondary} />
<Bar dataKey="value3" fill={colors.success} />
```

---

## 🎭 Shadows

```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05)
--shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)
```

**Dark mode shadows are stronger (0.5 opacity instead of 0.1)**

---

## 📐 Border Radius

```css
--radius-sm: 0.375rem  /* 6px - small elements */
--radius: 0.5rem       /* 8px - default */
--radius-md: 0.75rem   /* 12px - medium elements */
--radius-lg: 1rem      /* 16px - large elements */
--radius-xl: 1.5rem    /* 24px - cards, panels */
```

---

## ⏱️ Transitions

```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1)
--transition-base: 200ms cubic-bezier(0.4, 0, 0.2, 1)
--transition-slow: 300ms cubic-bezier(0.4, 0, 0.2, 1)
--transition-bounce: 500ms cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

---

## 🎯 Usage Examples

### Button Variants

```tsx
// Primary - Purple gradient
<Button variant="primary">Primary</Button>

// Success - Green
<Button variant="success">Success</Button>

// Warning - Orange
<Button variant="warning">Warning</Button>

// Danger - Red
<Button variant="danger">Danger</Button>
```

### Badge Variants

```tsx
// Success - Green background
<Badge variant="success">Active</Badge>

// Warning - Orange background
<Badge variant="warning">Pending</Badge>

// Error - Red background
<Badge variant="error">Failed</Badge>

// Info - Cyan background
<Badge variant="info">Info</Badge>
```

### StatsCard Colors

```tsx
// Primary - Purple gradient
<StatsCard color="primary" variant="gradient" />

// Success - Green gradient
<StatsCard color="success" variant="gradient" />

// Warning - Orange gradient
<StatsCard color="warning" variant="gradient" />

// Info - Teal gradient
<StatsCard color="info" variant="gradient" />
```

---

## 🎨 Accessibility

All color combinations meet WCAG 2.1 AA standards:

- **Text on backgrounds:** Minimum 4.5:1 contrast ratio
- **Large text:** Minimum 3:1 contrast ratio
- **UI components:** Minimum 3:1 contrast ratio

### High Contrast Pairs

✅ Good contrast:
- `--gray-900` on `--background` (light mode)
- `--gray-50` on `--background` (dark mode)
- `--primary-700` on `--primary-100`
- `--success-700` on `--success-100`

---

## 🔧 Customization

To change the color scheme, edit `frontend/src/styles/theme.css`:

```css
:root {
  /* Change primary color */
  --primary-500: #your-color;
  --primary-600: #your-darker-color;
  
  /* Change gradient */
  --gradient-primary: linear-gradient(135deg, #color1 0%, #color2 100%);
  
  /* Change chart colors */
  --chart-1: #your-chart-color;
}
```

---

**Use these colors consistently for a professional, cohesive design! 🎨**
