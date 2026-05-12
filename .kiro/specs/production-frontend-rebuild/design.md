# Design Document: Production Frontend Rebuild

## Overview

This design document specifies the technical architecture and implementation details for building a production-ready frontend application from scratch in the `frontend_final` folder. The system replaces the existing prototype with a polished, scalable Next.js 15+ application that serves three distinct user roles through separate portals: Super Admins (system-wide management), Restaurant Admins (restaurant operations), and Customers (menu browsing and ordering).

### Design Goals

1. **Type Safety**: Strict TypeScript with zero `any` types, comprehensive type definitions for all API contracts
2. **Performance**: Lighthouse score 90+, FCP < 1.5s, TTI < 3.5s, CLS < 0.1
3. **Accessibility**: WCAG 2.1 Level AA compliance with full keyboard navigation and screen reader support
4. **Testability**: 80%+ code coverage with unit, integration, and E2E tests
5. **Maintainability**: Feature-based architecture, consistent patterns, comprehensive documentation
6. **Security**: XSS prevention, CSRF protection, secure token storage, input sanitization
7. **User Experience**: Smooth animations, real-time updates, offline support, responsive design
8. **Design Consistency**: Exact implementation of teal/cyan SaaS theme from theme.html

### Technology Stack

- **Framework**: Next.js 15+ with App Router and React Server Components
- **Language**: TypeScript 5+ in strict mode
- **Styling**: Tailwind CSS 3+ with CSS custom properties for theming
- **State Management**: Zustand for global state, React Query for server state
- **Forms**: React Hook Form with Zod validation schemas
- **UI Components**: Radix UI primitives with custom styling
- **Real-time**: Socket.IO client for WebSocket communication
- **Testing**: Vitest (unit/integration), React Testing Library, Playwright (E2E)
- **3D/AR**: Google Model Viewer for AR menu viewing
- **Charts**: Recharts for data visualization
- **Fonts**: Bricolage Grotesque (primary), DM Mono (monospace)

## Architecture

### Folder Structure

```
frontend_final/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── (auth)/                   # Auth routes (login, register)
│   │   ├── (super-admin)/            # Super admin portal routes
│   │   ├── (restaurant)/             # Restaurant admin portal routes
│   │   ├── (customer)/               # Customer portal routes
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Landing/redirect page
│   │   └── error.tsx                 # Global error boundary
│   ├── components/
│   │   ├── ui/                       # Design system primitives
│   │   ├── features/                 # Feature-specific components
│   │   ├── layouts/                  # Layout components (sidebar, topbar)
│   │   └── shared/                   # Shared components
│   ├── lib/
│   │   ├── api/                      # API client and endpoints
│   │   ├── auth/                     # Authentication utilities
│   │   ├── hooks/                    # Custom React hooks
│   │   ├── stores/                   # Zustand stores
│   │   ├── utils/                    # Utility functions
│   │   ├── validations/              # Zod schemas
│   │   └── constants.ts              # Application constants
│   ├── types/                        # TypeScript type definitions
│   ├── styles/                       # Global styles and theme
│   └── config/                       # Configuration files
├── public/                           # Static assets
├── tests/
│   ├── unit/                         # Unit tests
│   ├── integration/                  # Integration tests
│   └── e2e/                          # Playwright E2E tests
├── .env.development                  # Development environment variables
├── .env.production                   # Production environment variables
├── next.config.js                    # Next.js configuration
├── tailwind.config.ts                # Tailwind configuration
├── tsconfig.json                     # TypeScript configuration
├── vitest.config.ts                  # Vitest configuration
└── playwright.config.ts              # Playwright configuration
```


### Route Organization

The application uses Next.js route groups to organize routes by user role:

**Authentication Routes** `(auth)/`
- `/login` - Login page with email/password form
- `/register` - Registration page (if enabled)
- `/forgot-password` - Password reset request
- `/reset-password` - Password reset form

**Super Admin Portal** `(super-admin)/`
- `/admin/dashboard` - System-wide analytics and metrics
- `/admin/restaurants` - Restaurant management (CRUD)
- `/admin/users` - Admin user management (CRUD)
- `/admin/analytics` - Advanced analytics and reporting
- `/admin/settings` - System settings
- `/admin/activity` - Audit trail and activity logs

**Restaurant Admin Portal** `(restaurant)/`
- `/restaurant/dashboard` - Restaurant-specific analytics
- `/restaurant/kds` - Kitchen Display System (real-time orders)
- `/restaurant/menu` - Menu management (categories and items)
- `/restaurant/tables` - Table management and QR code generation
- `/restaurant/orders` - Order history and management
- `/restaurant/settings` - Restaurant settings
- `/restaurant/activity` - Restaurant activity logs

**Customer Portal** `(customer)/`
- `/menu/:restaurantId/:tableId` - QR menu viewer
- `/cart` - Shopping cart
- `/order/:orderId` - Order tracking page
- `/` - Landing page or restaurant selector

### Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant LoginPage
    participant AuthService
    participant API
    participant Store
    participant ProtectedRoute

    User->>LoginPage: Enter credentials
    LoginPage->>AuthService: login(email, password)
    AuthService->>API: POST /auth/login
    API-->>AuthService: JWT token + user data
    AuthService->>Store: setAuth(token, user)
    AuthService->>Storage: Encrypt and store token
    AuthService-->>LoginPage: Success
    LoginPage->>ProtectedRoute: Redirect to dashboard
    ProtectedRoute->>Store: Check auth state
    ProtectedRoute->>User: Render dashboard
```

### Real-Time Communication Architecture

```mermaid
graph TD
    A[React Component] -->|Subscribe| B[useSocket Hook]
    B -->|Connect| C[Socket.IO Client]
    C -->|Authenticate| D[Backend WebSocket Server]
    D -->|Emit Events| C
    C -->|Update| B
    B -->|Trigger| E[React Query Invalidation]
    E -->|Refetch| F[API Client]
    F -->|Update Cache| A
```

### State Management Strategy

The application uses a hybrid state management approach:

1. **Server State** (React Query): API data, caching, synchronization
2. **Global Client State** (Zustand): Authentication, user preferences, UI state
3. **Local Component State** (useState): Component-specific ephemeral state
4. **Form State** (React Hook Form): Form data and validation state

## Components and Interfaces

### Design System Components

The design system provides primitive UI components that implement the exact theme from theme.html. All components use CSS custom properties for theming and support dark mode by default.

#### Button Component

```typescript
// components/ui/button.tsx
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-bold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary: 'bg-gradient-to-br from-teal-600 to-teal-400 text-teal-950 hover:brightness-110 hover:shadow-[0_0_18px_rgba(45,212,191,0.4)] hover:-translate-y-0.5 active:translate-y-0',
        secondary: 'bg-surface-elevated border border-default text-primary hover:border-hover hover:text-accent hover:bg-[#1a2d47]',
        ghost: 'bg-transparent border border-focus text-accent hover:bg-state-active-bg hover:border-active hover:shadow-[0_0_12px_rgba(45,212,191,0.15)]',
        danger: 'bg-status-error-bg border border-status-error-border text-status-error hover:bg-[rgba(244,63,94,0.18)] hover:shadow-[0_0_14px_rgba(244,63,94,0.25)]',
        warning: 'bg-status-warning-bg border border-status-warning-border text-status-warning hover:bg-[rgba(245,158,11,0.18)] hover:shadow-[0_0_14px_rgba(245,158,11,0.25)]',
        subtle: 'bg-transparent text-secondary hover:bg-surface-elevated hover:text-primary',
      },
      size: {
        sm: 'px-3 py-1.5 text-xs rounded-lg',
        md: 'px-5 py-2.5 text-sm rounded-lg',
        lg: 'px-7 py-3.5 text-base rounded-xl',
        xl: 'px-9 py-4 text-lg rounded-xl',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Button({
  variant,
  size,
  isLoading,
  leftIcon,
  rightIcon,
  children,
  disabled,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <Spinner size="sm" /> : leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
```


#### Input Component

```typescript
// components/ui/input.tsx
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Input({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  className,
  ...props
}: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-semibold text-secondary">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            {leftIcon}
          </div>
        )}
        <input
          className={cn(
            'w-full bg-[#0b1524] border border-default rounded-lg px-3.5 py-2.5 text-sm text-primary',
            'placeholder:text-muted outline-none transition-all duration-200',
            'hover:border-hover hover:bg-surface-card',
            'focus:border-focus focus:bg-surface-card focus:ring-4 focus:ring-[rgba(45,212,191,0.12)]',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            error && 'border-error focus:ring-[rgba(244,63,94,0.12)]',
            leftIcon && 'pl-10',
            rightIcon && 'pr-10',
            className
          )}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted">
            {rightIcon}
          </div>
        )}
      </div>
      {error && <span className="text-xs text-status-error">{error}</span>}
      {hint && !error && <span className="text-xs text-muted">{hint}</span>}
    </div>
  );
}
```

#### Card Component

```typescript
// components/ui/card.tsx
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'hover' | 'active';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function Card({
  variant = 'default',
  padding = 'md',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface-card border border-subtle rounded-xl transition-all duration-200 relative overflow-hidden',
        'before:absolute before:top-0 before:left-0 before:right-0 before:h-px',
        'before:bg-gradient-to-r before:from-transparent before:via-[rgba(45,212,191,0.15)] before:to-transparent',
        'before:opacity-0 before:transition-opacity',
        variant === 'hover' && 'hover:bg-surface-card-hover hover:border-hover hover:before:opacity-100',
        variant === 'elevated' && 'bg-surface-elevated border-strong shadow-lg',
        variant === 'active' && 'border-active shadow-[0_0_0_1px_rgba(45,212,191,0.08),0_0_20px_rgba(45,212,191,0.08)]',
        padding === 'sm' && 'p-3',
        padding === 'md' && 'p-5',
        padding === 'lg' && 'p-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
```

#### Badge Component

```typescript
// components/ui/badge.tsx
const badgeVariants = cva(
  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium font-mono uppercase tracking-wide',
  {
    variants: {
      variant: {
        success: 'bg-status-success-bg text-status-success border border-status-success-border',
        warning: 'bg-status-warning-bg text-status-warning border border-status-warning-border',
        error: 'bg-status-error-bg text-status-error border border-status-error-border',
        info: 'bg-status-info-bg text-status-info border border-status-info-border',
        active: 'bg-state-active-bg text-teal-300 border border-[rgba(45,212,191,0.25)]',
        inactive: 'bg-state-inactive-bg text-state-inactive border border-[rgba(71,85,105,0.3)]',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  }
);

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  children: React.ReactNode;
  dot?: boolean;
  pulse?: boolean;
}

export function Badge({ variant, children, dot, pulse }: BadgeProps) {
  return (
    <span className={badgeVariants({ variant })}>
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full',
            pulse && 'animate-pulse',
            variant === 'success' && 'bg-status-success shadow-[0_0_6px_var(--status-success)]',
            variant === 'active' && 'bg-teal-400 shadow-[0_0_6px_var(--teal-400)]'
          )}
        />
      )}
      {children}
    </span>
  );
}
```

#### Modal Component

```typescript
// components/ui/modal.tsx
import * as Dialog from '@radix-ui/react-dialog';

interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  size = 'md',
}: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-surface-overlay backdrop-blur-sm z-50 animate-fade-in" />
        <Dialog.Content
          className={cn(
            'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50',
            'bg-surface-modal border border-[rgba(45,212,191,0.2)] rounded-2xl shadow-2xl',
            'animate-scale-in focus:outline-none',
            size === 'sm' && 'w-full max-w-md',
            size === 'md' && 'w-full max-w-lg',
            size === 'lg' && 'w-full max-w-2xl',
            size === 'xl' && 'w-full max-w-4xl'
          )}
        >
          <div className="p-6 border-b border-subtle">
            <Dialog.Title className="text-xl font-bold text-primary">
              {title}
            </Dialog.Title>
            {description && (
              <Dialog.Description className="mt-2 text-sm text-secondary">
                {description}
              </Dialog.Description>
            )}
          </div>
          <div className="p-6">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
```

### Feature Components

#### Sidebar Navigation

```typescript
// components/layouts/sidebar.tsx
interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

interface SidebarProps {
  items: NavItem[];
  logo: React.ReactNode;
  user: {
    name: string;
    role: string;
    avatar: string;
  };
}

export function Sidebar({ items, logo, user }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-56 flex-shrink-0 bg-gradient-to-b from-[#080f1e] to-[#060c17] border-r border-subtle flex flex-col">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-subtle flex items-center gap-2.5">
        {logo}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 overflow-y-auto">
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-all mb-0.5 relative',
                isActive
                  ? 'bg-gradient-to-br from-[rgba(13,148,136,0.18)] to-[rgba(45,212,191,0.1)] text-accent border border-[rgba(45,212,191,0.12)]'
                  : 'text-secondary hover:bg-[rgba(255,255,255,0.04)] hover:text-primary',
                item.disabled && 'opacity-40 cursor-not-allowed pointer-events-none'
              )}
            >
              {isActive && (
                <span className="absolute left-0 top-1 bottom-1 w-0.5 rounded-r bg-gradient-to-b from-teal-600 to-teal-400" />
              )}
              <span className="w-4.5 text-center">{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span className="px-1.5 py-0.5 text-[9px] font-mono bg-state-active-bg text-accent border border-[rgba(45,212,191,0.2)] rounded-lg">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="p-2 border-t border-subtle">
        <button className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-[rgba(255,255,255,0.04)] transition-colors">
          <div className="w-7.5 h-7.5 rounded-lg bg-gradient-to-br from-teal-600 to-cyan-600 flex items-center justify-center text-xs font-bold text-white">
            {user.name.charAt(0)}
          </div>
          <div className="flex-1 text-left">
            <div className="text-xs font-semibold text-primary">{user.name}</div>
            <div className="text-[10px] text-muted">{user.role}</div>
          </div>
        </button>
      </div>
    </aside>
  );
}
```


#### Kitchen Display System (KDS)

```typescript
// components/features/kds/order-card.tsx
interface OrderCardProps {
  order: {
    id: string;
    orderNumber: string;
    tableNumber: string;
    items: Array<{
      name: string;
      quantity: number;
      specialInstructions?: string;
    }>;
    status: 'NEW' | 'PREPARING' | 'READY' | 'COMPLETED';
    createdAt: Date;
  };
  onStatusChange: (orderId: string, newStatus: string) => void;
}

export function OrderCard({ order, onStatusChange }: OrderCardProps) {
  const elapsedMinutes = Math.floor(
    (Date.now() - order.createdAt.getTime()) / 60000
  );
  const isOverdue = elapsedMinutes > 15;

  return (
    <Card
      variant="elevated"
      className={cn(
        'animate-slide-in',
        isOverdue && 'border-status-warning-border'
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-lg font-bold text-primary">
            #{order.orderNumber}
          </div>
          <div className="text-sm text-secondary">Table {order.tableNumber}</div>
        </div>
        <Badge
          variant={isOverdue ? 'warning' : 'info'}
          className="font-mono text-xs"
        >
          {elapsedMinutes}m
        </Badge>
      </div>

      <div className="space-y-2 mb-4">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex gap-2">
            <span className="flex-shrink-0 w-6 h-6 rounded bg-surface-elevated flex items-center justify-center text-xs font-bold text-accent">
              {item.quantity}
            </span>
            <div className="flex-1">
              <div className="text-sm font-medium text-primary">{item.name}</div>
              {item.specialInstructions && (
                <div className="text-xs text-muted italic">
                  {item.specialInstructions}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        {order.status === 'NEW' && (
          <Button
            size="sm"
            variant="primary"
            onClick={() => onStatusChange(order.id, 'PREPARING')}
            className="flex-1"
          >
            Start Preparing
          </Button>
        )}
        {order.status === 'PREPARING' && (
          <Button
            size="sm"
            variant="primary"
            onClick={() => onStatusChange(order.id, 'READY')}
            className="flex-1"
          >
            Mark Ready
          </Button>
        )}
        {order.status === 'READY' && (
          <Button
            size="sm"
            variant="success"
            onClick={() => onStatusChange(order.id, 'COMPLETED')}
            className="flex-1"
          >
            Complete
          </Button>
        )}
      </div>
    </Card>
  );
}
```

#### QR Menu Viewer

```typescript
// components/features/menu/menu-item-card.tsx
interface MenuItemCardProps {
  item: {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
    arModelUrl?: string;
    dietaryTags: string[];
  };
  onAddToCart: (itemId: string) => void;
}

export function MenuItemCard({ item, onAddToCart }: MenuItemCardProps) {
  const [showARViewer, setShowARViewer] = useState(false);

  return (
    <>
      <Card variant="hover" padding="none" className="overflow-hidden">
        {item.imageUrl && (
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={item.imageUrl}
              alt={item.name}
              fill
              className="object-cover transition-transform hover:scale-105"
            />
            {item.arModelUrl && (
              <button
                onClick={() => setShowARViewer(true)}
                className="absolute top-2 right-2 px-2 py-1 bg-surface-overlay backdrop-blur-sm rounded-lg text-xs font-medium text-primary border border-subtle hover:border-hover transition-colors"
              >
                🔮 View in AR
              </button>
            )}
          </div>
        )}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-base font-bold text-primary">{item.name}</h3>
            <span className="text-lg font-bold text-accent font-mono">
              ${item.price.toFixed(2)}
            </span>
          </div>
          <p className="text-sm text-secondary mb-3 line-clamp-2">
            {item.description}
          </p>
          {item.dietaryTags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {item.dietaryTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[10px] font-medium bg-surface-elevated text-muted rounded border border-subtle"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <Button
            size="sm"
            variant="primary"
            onClick={() => onAddToCart(item.id)}
            className="w-full"
          >
            Add to Cart
          </Button>
        </div>
      </Card>

      {showARViewer && item.arModelUrl && (
        <ARViewer
          modelUrl={item.arModelUrl}
          itemName={item.name}
          onClose={() => setShowARViewer(false)}
        />
      )}
    </>
  );
}
```

## Data Models

### TypeScript Interfaces

```typescript
// types/auth.ts
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'SUPER_ADMIN' | 'RESTAURANT_ADMIN';
  restaurantId?: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginResponse {
  token: string;
  user: User;
  expiresIn: number;
}

// types/restaurant.ts
export interface Restaurant {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  logo?: string;
  description?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  adminId: string;
  admin?: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateRestaurantInput {
  name: string;
  address: string;
  phone: string;
  email: string;
  adminId: string;
  logo?: string;
  description?: string;
}

// types/menu.ts
export interface MenuCategory {
  id: string;
  restaurantId: string;
  name: string;
  description?: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  arModelUrl?: string;
  dietaryTags: string[];
  isAvailable: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

// types/order.ts
export interface OrderItem {
  id: string;
  menuItemId: string;
  menuItem?: MenuItem;
  quantity: number;
  price: number;
  specialInstructions?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  restaurantId: string;
  tableId: string;
  table?: Table;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'NEW' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED';
  createdAt: Date;
  updatedAt: Date;
}

// types/table.ts
export interface Table {
  id: string;
  restaurantId: string;
  tableNumber: string;
  seatingCapacity: number;
  qrCode: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// types/analytics.ts
export interface DashboardMetrics {
  totalRevenue: number;
  totalOrders: number;
  activeOrders: number;
  completedOrders: number;
  revenueChange: number;
  ordersChange: number;
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
}

export interface OrdersByStatus {
  status: string;
  count: number;
  percentage: number;
}

export interface TopMenuItem {
  id: string;
  name: string;
  orderCount: number;
  revenue: number;
}
```


### API Client Architecture

```typescript
// lib/api/client.ts
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

// lib/api/axios-instance.ts
import axios from 'axios';
import { getAuthToken, refreshAuthToken } from '@/lib/auth/token';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: Attach auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: Handle errors and token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401: Attempt token refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const newToken = await refreshAuthToken();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Redirect to login
        window.location.href = '/login?session=expired';
        return Promise.reject(refreshError);
      }
    }

    // Handle 403: Redirect to unauthorized page
    if (error.response?.status === 403) {
      window.location.href = '/unauthorized';
    }

    return Promise.reject(error);
  }
);

// lib/api/endpoints/restaurants.ts
export const restaurantsApi = {
  getAll: (params?: { search?: string; page?: number; limit?: number }) =>
    apiClient.get<PaginatedResponse<Restaurant>>('/restaurants', { params }),

  getById: (id: string) =>
    apiClient.get<Restaurant>(`/restaurants/${id}`),

  create: (data: CreateRestaurantInput) =>
    apiClient.post<Restaurant>('/restaurants', data),

  update: (id: string, data: Partial<CreateRestaurantInput>) =>
    apiClient.patch<Restaurant>(`/restaurants/${id}`, data),

  delete: (id: string) =>
    apiClient.delete(`/restaurants/${id}`),
};

// lib/api/hooks/use-restaurants.ts
export function useRestaurants(params?: {
  search?: string;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ['restaurants', params],
    queryFn: () => restaurantsApi.getAll(params).then((res) => res.data),
  });
}

export function useRestaurant(id: string) {
  return useQuery({
    queryKey: ['restaurants', id],
    queryFn: () => restaurantsApi.getById(id).then((res) => res.data),
    enabled: !!id,
  });
}

export function useCreateRestaurant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateRestaurantInput) =>
      restaurantsApi.create(data).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurants'] });
      toast.success('Restaurant created successfully');
    },
    onError: (error: AxiosError<ApiError>) => {
      toast.error(error.response?.data?.message || 'Failed to create restaurant');
    },
  });
}
```

### Validation Schemas

```typescript
// lib/validations/auth.ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      'Password must contain uppercase, lowercase, number, and special character'
    ),
  rememberMe: z.boolean().default(false),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// lib/validations/restaurant.ts
export const restaurantSchema = z.object({
  name: z
    .string()
    .min(1, 'Restaurant name is required')
    .max(100, 'Name must be less than 100 characters'),
  address: z
    .string()
    .min(1, 'Address is required')
    .max(200, 'Address must be less than 200 characters'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^\+?[\d\s\-()]+$/, 'Invalid phone number format'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  adminId: z.string().uuid('Invalid admin ID'),
  logo: z.string().url('Invalid logo URL').optional(),
  description: z.string().max(500, 'Description must be less than 500 characters').optional(),
});

export type RestaurantFormData = z.infer<typeof restaurantSchema>;

// lib/validations/menu.ts
export const menuItemSchema = z.object({
  name: z
    .string()
    .min(1, 'Item name is required')
    .max(100, 'Name must be less than 100 characters'),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(500, 'Description must be less than 500 characters'),
  price: z
    .number()
    .positive('Price must be positive')
    .max(10000, 'Price must be less than $10,000'),
  categoryId: z.string().uuid('Invalid category ID'),
  imageUrl: z.string().url('Invalid image URL').optional(),
  arModelUrl: z.string().url('Invalid AR model URL').optional(),
  dietaryTags: z.array(z.string()).default([]),
  isAvailable: z.boolean().default(true),
});

export type MenuItemFormData = z.infer<typeof menuItemSchema>;
```

### State Management

```typescript
// lib/stores/auth-store.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { encryptData, decryptData } from '@/lib/utils/encryption';

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (token: string, user: User) => void;
  clearAuth: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      setAuth: (token, user) =>
        set({ token, user, isAuthenticated: true }),
      clearAuth: () =>
        set({ token: null, user: null, isAuthenticated: false }),
      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => ({
        getItem: (name) => {
          const item = localStorage.getItem(name);
          return item ? decryptData(item) : null;
        },
        setItem: (name, value) => {
          localStorage.setItem(name, encryptData(value));
        },
        removeItem: (name) => localStorage.removeItem(name),
      })),
    }
  )
);

// lib/stores/cart-store.ts
interface CartItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  specialInstructions?: string;
}

interface CartStore {
  items: CartItem[];
  restaurantId: string | null;
  tableId: string | null;
  addItem: (item: CartItem) => void;
  removeItem: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
  setContext: (restaurantId: string, tableId: string) => void;
  getTotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      restaurantId: null,
      tableId: null,
      addItem: (item) =>
        set((state) => {
          const existingItem = state.items.find(
            (i) => i.menuItemId === item.menuItemId
          );
          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.menuItemId === item.menuItemId
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, item] };
        }),
      removeItem: (menuItemId) =>
        set((state) => ({
          items: state.items.filter((i) => i.menuItemId !== menuItemId),
        })),
      updateQuantity: (menuItemId, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.menuItemId === menuItemId ? { ...i, quantity } : i
          ),
        })),
      clearCart: () => set({ items: [], restaurantId: null, tableId: null }),
      setContext: (restaurantId, tableId) => set({ restaurantId, tableId }),
      getTotal: () => {
        const { items } = get();
        return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
```


### Real-Time Communication

```typescript
// lib/hooks/use-socket.ts
import { useEffect, useRef } from 'use';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '@/lib/stores/auth-store';
import { useQueryClient } from '@tanstack/react-query';

export function useSocket() {
  const socketRef = useRef<Socket | null>(null);
  const { token } = useAuthStore();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!token) return;

    // Initialize socket connection
    const socket = io(process.env.NEXT_PUBLIC_WS_URL!, {
      auth: { token },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: Infinity,
    });

    socketRef.current = socket;

    // Connection event handlers
    socket.on('connect', () => {
      console.log('WebSocket connected');
    });

    socket.on('disconnect', () => {
      console.log('WebSocket disconnected');
    });

    socket.on('reconnect', (attemptNumber) => {
      console.log(`Reconnected after ${attemptNumber} attempts`);
      // Sync missed updates
      queryClient.invalidateQueries();
    });

    // Cleanup
    return () => {
      socket.disconnect();
    };
  }, [token, queryClient]);

  return socketRef.current;
}

// lib/hooks/use-order-events.ts
export function useOrderEvents(restaurantId: string) {
  const socket = useSocket();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!socket) return;

    const handleNewOrder = (order: Order) => {
      queryClient.setQueryData<Order[]>(['orders', restaurantId], (old) =>
        old ? [order, ...old] : [order]
      );
      toast.info(`New order #${order.orderNumber}`);
      playNotificationSound();
    };

    const handleOrderStatusChange = (data: {
      orderId: string;
      status: string;
    }) => {
      queryClient.invalidateQueries({ queryKey: ['orders', restaurantId] });
      queryClient.invalidateQueries({ queryKey: ['orders', data.orderId] });
    };

    socket.on('order:new', handleNewOrder);
    socket.on('order:status-changed', handleOrderStatusChange);

    return () => {
      socket.off('order:new', handleNewOrder);
      socket.off('order:status-changed', handleOrderStatusChange);
    };
  }, [socket, restaurantId, queryClient]);
}
```

## Error Handling

### Error Boundary Implementation

```typescript
// components/error-boundary.tsx
'use client';

import { Component, ReactNode } from 'react';
import { Button } from '@/components/ui/button';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Log to error tracking service in production
    if (process.env.NODE_ENV === 'production') {
      // logErrorToService(error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="max-w-md w-full text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h1 className="text-2xl font-bold text-primary mb-2">
              Something went wrong
            </h1>
            <p className="text-secondary mb-6">
              We're sorry for the inconvenience. Please try refreshing the page.
            </p>
            <div className="flex gap-3 justify-center">
              <Button
                variant="primary"
                onClick={() => window.location.reload()}
              >
                Refresh Page
              </Button>
              <Button variant="secondary" onClick={() => (window.location.href = '/')}>
                Go Home
              </Button>
            </div>
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <pre className="mt-6 p-4 bg-surface-elevated rounded-lg text-left text-xs overflow-auto">
                {this.state.error.stack}
              </pre>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
```

### Toast Notification System

```typescript
// lib/toast.ts
import { toast as sonnerToast } from 'sonner';

export const toast = {
  success: (message: string) =>
    sonnerToast.success(message, {
      duration: 5000,
      className: 'bg-status-success-bg border-status-success-border text-status-success',
    }),

  error: (message: string) =>
    sonnerToast.error(message, {
      duration: 5000,
      className: 'bg-status-error-bg border-status-error-border text-status-error',
    }),

  warning: (message: string) =>
    sonnerToast.warning(message, {
      duration: 5000,
      className: 'bg-status-warning-bg border-status-warning-border text-status-warning',
    }),

  info: (message: string) =>
    sonnerToast.info(message, {
      duration: 5000,
      className: 'bg-status-info-bg border-status-info-border text-status-info',
    }),
};
```

## Testing Strategy

The application implements a comprehensive testing strategy with both unit tests and property-based tests to ensure correctness and reliability.

### Testing Approach

**Dual Testing Strategy:**
- **Unit Tests**: Verify specific examples, edge cases, error conditions, and integration points
- **Property-Based Tests**: Verify universal properties across all inputs using randomized testing

Both approaches are complementary and necessary for comprehensive coverage. Unit tests catch concrete bugs and verify specific scenarios, while property-based tests verify general correctness across a wide range of inputs.

### Property-Based Testing Configuration

- **Library**: fast-check for JavaScript/TypeScript property-based testing
- **Iterations**: Minimum 100 runs per property test (configurable via environment)
- **Tagging**: Each property test references its design document property with format:
  ```typescript
  // Feature: production-frontend-rebuild, Property 1: [property text]
  ```

### Test Organization

```
tests/
├── unit/
│   ├── utils/
│   │   ├── validation.test.ts
│   │   ├── encryption.test.ts
│   │   └── formatting.test.ts
│   ├── hooks/
│   │   ├── use-auth.test.ts
│   │   └── use-socket.test.ts
│   └── stores/
│       ├── auth-store.test.ts
│       └── cart-store.test.ts
├── integration/
│   ├── auth-flow.test.tsx
│   ├── restaurant-crud.test.tsx
│   ├── menu-management.test.tsx
│   └── order-placement.test.tsx
├── e2e/
│   ├── super-admin.spec.ts
│   ├── restaurant-admin.spec.ts
│   └── customer.spec.ts
└── properties/
    ├── validation.properties.test.ts
    ├── auth.properties.test.ts
    ├── forms.properties.test.ts
    └── state.properties.test.ts
```

### Example Property-Based Test

```typescript
// tests/properties/validation.properties.test.ts
import { describe, it } from 'vitest';
import * as fc from 'fast-check';
import { loginSchema } from '@/lib/validations/auth';

describe('Validation Properties', () => {
  // Feature: production-frontend-rebuild, Property 1: Email validation correctness
  it('should correctly validate email addresses according to RFC 5322', () => {
    fc.assert(
      fc.property(
        fc.emailAddress(),
        (email) => {
          const result = loginSchema.shape.email.safeParse(email);
          return result.success === true;
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: production-frontend-rebuild, Property 2: Password validation requirements
  it('should validate passwords with required complexity', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 8 }).filter(pwd =>
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(pwd)
        ),
        (password) => {
          const result = loginSchema.shape.password.safeParse(password);
          return result.success === true;
        }
      ),
      { numRuns: 100 }
    );
  });
});
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Authentication Token Storage Security

*For any* valid authentication token, when stored by the Authentication_System, the token SHALL be encrypted using AES-256 encryption before be