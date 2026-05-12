# Restaurant Management System - Frontend

A production-ready Next.js 15+ application for restaurant management with three distinct portals: Super Admin, Restaurant Admin, and Customer.

## 🏗️ Architecture Overview

This application is built using modern web technologies with a focus on type safety, performance, accessibility, and maintainability.

### Technology Stack

- **Framework**: Next.js 15+ with App Router and React Server Components
- **Language**: TypeScript 5+ in strict mode
- **Styling**: Tailwind CSS 4+ with CSS custom properties
- **State Management**: Zustand (global state) + React Query (server state)
- **Forms**: React Hook Form + Zod validation
- **UI Components**: Radix UI primitives with custom styling
- **Real-time**: Socket.IO client for WebSocket communication
- **Testing**: Vitest (unit/integration) + Playwright (E2E)
- **3D/AR**: Google Model Viewer
- **Charts**: Recharts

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
│   │   └── page.tsx                  # Landing/redirect page
│   ├── components/
│   │   ├── ui/                       # Design system primitives
│   │   ├── features/                 # Feature-specific components
│   │   ├── layouts/                  # Layout components
│   │   └── shared/                   # Shared components
│   ├── lib/
│   │   ├── api/                      # API client and endpoints
│   │   ├── auth/                     # Authentication utilities
│   │   ├── hooks/                    # Custom React hooks
│   │   ├── stores/                   # Zustand stores
│   │   ├── utils/                    # Utility functions
│   │   └── validations/              # Zod schemas
│   ├── types/                        # TypeScript type definitions
│   ├── styles/                       # Global styles and theme
│   └── config/                       # Configuration files
├── tests/
│   ├── unit/                         # Unit tests
│   ├── integration/                  # Integration tests
│   └── e2e/                          # Playwright E2E tests
└── public/                           # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Backend API running on `http://localhost:3001` (or configure in `.env`)

### Installation

1. Clone the repository and navigate to the frontend directory:

```bash
cd frontend_final
```

2. Install dependencies:

```bash
npm install
```

3. Copy the environment variables:

```bash
cp .env.example .env.development
```

4. Update the environment variables in `.env.development` if needed.

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm run start
```

## 🧪 Testing

### Unit and Integration Tests

```bash
# Run tests once
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

### End-to-End Tests

```bash
# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui
```

## 🎨 Code Quality

### Linting

```bash
# Check for linting errors
npm run lint

# Fix linting errors
npm run lint:fix
```

### Formatting

```bash
# Check formatting
npm run format:check

# Fix formatting
npm run format
```

### Git Hooks

This project uses Husky and lint-staged to automatically lint and format code before commits.

## 📁 Key Features

### Super Admin Portal
- System-wide analytics dashboard
- Restaurant management (CRUD)
- Admin user management
- Activity logs and audit trail

### Restaurant Admin Portal
- Restaurant-specific analytics
- Kitchen Display System (KDS) with real-time updates
- Menu management (categories and items)
- Table management and QR code generation
- Order history

### Customer Portal
- QR code menu viewer
- AR menu item viewer (3D models)
- Shopping cart
- Order placement and tracking

## 🔐 Authentication

The application uses JWT-based authentication with encrypted token storage. Three user roles are supported:

- **SUPER_ADMIN**: Full system access
- **RESTAURANT_ADMIN**: Restaurant-specific access
- **CUSTOMER**: Public menu access (no authentication required)

## 🌐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:3001/api` |
| `NEXT_PUBLIC_WS_URL` | WebSocket server URL | `http://localhost:3001` |
| `NEXT_PUBLIC_APP_NAME` | Application name | `Restaurant Management System` |
| `NEXT_PUBLIC_APP_VERSION` | Application version | `1.0.0` |
| `NEXT_PUBLIC_ENABLE_AR` | Enable AR features | `true` |
| `NEXT_PUBLIC_ENABLE_NOTIFICATIONS` | Enable notifications | `true` |

## 🎯 Design System

The application implements a custom design system with a teal/cyan color palette. All components use CSS custom properties for theming and support dark mode by default.

### Typography
- **Primary Font**: Bricolage Grotesque
- **Monospace Font**: DM Mono

### Color Palette
- **Primary**: Teal (#2dd4bf, #14b8a6, #0d9488)
- **Accent**: Cyan (#22d3ee, #06b6d4)
- **Supporting**: Emerald, Violet, Indigo

## 📚 Documentation

For more detailed documentation, see:
- [Design Document](.kiro/specs/production-frontend-rebuild/design.md)
- [Requirements Document](.kiro/specs/production-frontend-rebuild/requirements.md)
- [Implementation Plan](.kiro/specs/production-frontend-rebuild/tasks.md)

## 🤝 Contributing

1. Create a feature branch from `main`
2. Make your changes
3. Ensure all tests pass
4. Submit a pull request

## 📄 License

This project is proprietary and confidential.
