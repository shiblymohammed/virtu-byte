# Implementation Plan: Production Frontend Rebuild

## Overview

This implementation plan breaks down the production-ready frontend application into discrete, actionable tasks. The application is built using Next.js 15+ with TypeScript, implementing three distinct portals: Super Admin (system-wide management), Restaurant Admin (restaurant operations), and Customer (menu browsing and ordering). The plan follows an incremental approach where each task builds on previous work, with checkpoints to ensure quality and gather feedback.

## Tasks

- [x] 1. Project Foundation and Configuration
  - Initialize Next.js 15+ project with TypeScript strict mode in `frontend_final/` directory
  - Configure Tailwind CSS with custom theme tokens matching the SaaS design system
  - Set up ESLint, Prettier, and Git hooks (Husky + lint-staged) for code quality
  - Create folder structure: app routes, components (ui, features, layouts, shared), lib (api, auth, hooks, stores, utils, validations), types, styles, config
  - Configure environment variables and validation for API_URL, WS_URL, and other settings
  - Set up Vitest and React Testing Library for unit/integration tests
  - Set up Playwright for E2E tests with browser configurations
  - Create README.md with setup instructions and architecture overview
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 27.1, 27.2, 27.3, 42.1, 42.2, 42.3, 43.1, 44.1, 44.2_

- [ ] 2. Design System - Core Theme and CSS Variables
  - Create global CSS file with all theme tokens as CSS custom properties
  - Implement color palette: primary (teal), accent (cyan), supporting colors, semantic status colors
  - Implement surface tokens: page background, sidebar, topbar, card, elevated, overlay, modal
  - Implement border tokens: subtle, default, strong, focus, hover, active, error
  - Implement text tokens: primary, secondary, muted, disabled, accent, link
  - Implement button, input, chart, and sidebar-specific color tokens
  - Configure Tailwind to use CSS custom properties for all theme colors
  - Set up typography system with Bricolage Grotesque and DM Mono fonts using next/font
  - Implement radial gradient background overlays for visual depth
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 9.10, 9.11, 9.12, 9.13, 9.14, 9.15, 9.16_


- [ ] 3. Design System - Primitive UI Components
  - [ ] 3.1 Create Button component with variants (primary, secondary, ghost, danger, warning, subtle) and sizes (sm, md, lg, xl)
    - Implement using class-variance-authority (cva) for variant management
    - Add loading state with spinner, leftIcon and rightIcon support
    - Ensure all button states match theme tokens exactly
    - _Requirements: 8.1, 8.7, 8.8_

  - [ ]* 3.2 Write unit tests for Button component
    - Test all variants render correctly
    - Test all sizes render correctly
    - Test loading state disables button and shows spinner
    - Test click handlers and keyboard interactions
    - _Requirements: 29.1, 29.2_

  - [ ] 3.3 Create Input component with label, error, hint, and icon support
    - Implement all input states: default, hover, focus, error, success, disabled
    - Support leftIcon and rightIcon props
    - Ensure focus rings and border colors match theme tokens
    - _Requirements: 8.1, 8.10_

  - [ ]* 3.4 Write unit tests for Input component
    - Test error state displays error message
    - Test hint displays when no error
    - Test disabled state
    - Test keyboard focus and accessibility
    - _Requirements: 29.1, 29.2, 29.6_

  - [ ] 3.5 Create Card component with variants (default, elevated, hover, active) and padding options
    - Implement gradient border effect on hover
    - Support composition patterns for CardHeader, CardContent, CardFooter
    - _Requirements: 8.1, 8.9, 8.14_

  - [ ] 3.6 Create Badge component with variants (success, warning, error, info, active, inactive)
    - Support dot indicator with optional pulse animation
    - Use monospace font for badge text
    - _Requirements: 8.1, 8.11_

  - [ ] 3.7 Create Modal component using Radix UI Dialog primitive
    - Implement overlay with backdrop blur
    - Support sizes: sm, md, lg, xl
    - Implement focus trap and return focus on close
    - Add close button and ESC key handler
    - _Requirements: 8.1, 8.2, 23.10_

  - [ ] 3.8 Create Select, Checkbox, Radio, Switch, Textarea, Label, Dropdown, Tooltip, Avatar, Spinner, and Skeleton components
    - Use Radix UI primitives where applicable
    - Implement all component states matching theme tokens
    - Ensure keyboard accessibility for all interactive components
    - _Requirements: 8.1, 8.2, 8.12, 23.2, 23.3_

  - [ ]* 3.9 Write unit tests for all primitive UI components
    - Test rendering with different props
    - Test interactive states and user interactions
    - Test accessibility attributes (ARIA labels, roles, keyboard navigation)
    - _Requirements: 29.1, 29.2, 29.6_


- [ ] 4. Authentication System and Token Management
  - [ ] 4.1 Create authentication utilities for token encryption/decryption using AES-256
    - Implement encryptData and decryptData functions
    - Implement getAuthToken, setAuthToken, removeAuthToken functions
    - Implement refreshAuthToken function with API call
    - _Requirements: 2.4, 26.1, 26.9_

  - [ ]* 4.2 Write property-based tests for token encryption
    - **Property 1: Encryption round-trip consistency**
    - **Validates: Requirements 2.4**
    - Test that decrypt(encrypt(token)) === token for all valid tokens
    - _Requirements: 28.7_

  - [ ] 4.3 Create Zustand auth store with encrypted persistence
    - Implement setAuth, clearAuth, updateUser actions
    - Use zustand persist middleware with custom encrypted storage
    - Store user, token, and isAuthenticated state
    - _Requirements: 7.1, 7.2, 7.3, 7.6_

  - [ ]* 4.4 Write unit tests for auth store
    - Test setAuth updates state correctly
    - Test clearAuth resets state
    - Test persistence to localStorage with encryption
    - Test hydration on app load
    - _Requirements: 28.3_

  - [ ] 4.5 Create login page with email/password form and "remember me" checkbox
    - Use React Hook Form with Zod validation schema
    - Implement loginSchema with email and password validation
    - Handle form submission and error display
    - Redirect to appropriate dashboard based on user role
    - _Requirements: 2.1, 2.2, 2.3, 6.1, 6.2, 6.3, 6.9, 6.10_

  - [ ]* 4.6 Write integration test for login flow
    - Mock API response for successful login
    - Test form validation errors display
    - Test successful login redirects to dashboard
    - Test "remember me" persists session
    - _Requirements: 30.1_

  - [ ] 4.7 Create ProtectedRoute component for route authorization
    - Check authentication status from auth store
    - Redirect unauthenticated users to login with return URL
    - Check user role permissions for route access
    - Redirect unauthorized users to /unauthorized page
    - _Requirements: 3.2, 3.3, 3.4_

  - [ ] 4.8 Create logout functionality
    - Clear auth store state
    - Clear localStorage
    - Redirect to login page
    - _Requirements: 2.6_


- [ ] 5. API Client and Data Fetching Infrastructure
  - [ ] 5.1 Create Axios instance with base configuration
    - Set baseURL, timeout, and default headers
    - Implement request interceptor to attach auth token
    - Implement response interceptor for error handling and token refresh
    - Handle 401 (token refresh), 403 (unauthorized), 500 (server error) responses
    - _Requirements: 4.1, 4.4, 4.5, 4.6, 4.7_

  - [ ] 5.2 Configure React Query (TanStack Query) with default options
    - Set staleTime, cacheTime, retry logic with exponential backoff
    - Configure query client for optimal caching
    - _Requirements: 4.1, 4.3, 25.11_

  - [ ] 5.3 Create TypeScript interfaces for all API data models
    - Define User, Restaurant, MenuCategory, MenuItem, Order, OrderItem, Table, Analytics types
    - Define API request and response types
    - Define PaginatedResponse generic type
    - _Requirements: 4.2_

  - [ ] 5.4 Create API endpoint functions for restaurants
    - Implement getAll, getById, create, update, delete functions
    - Use proper TypeScript types for requests and responses
    - _Requirements: 4.2_

  - [ ] 5.5 Create React Query hooks for restaurants
    - Implement useRestaurants, useRestaurant, useCreateRestaurant, useUpdateRestaurant, useDeleteRestaurant
    - Configure query invalidation on mutations
    - Implement optimistic updates for better UX
    - Display toast notifications on success/error
    - _Requirements: 4.8, 4.9, 4.10_

  - [ ]* 5.6 Write unit tests for API client
    - Mock Axios responses for success and error cases
    - Test request interceptor attaches token
    - Test response interceptor handles 401 with token refresh
    - Test response interceptor redirects on 403
    - _Requirements: 28.4_

  - [ ]* 5.7 Write unit tests for React Query hooks
    - Test useRestaurants fetches and caches data
    - Test useCreateRestaurant invalidates queries on success
    - Test error handling displays toast
    - _Requirements: 28.3_


- [ ] 6. Form System and Validation Schemas
  - [ ] 6.1 Create Zod validation schemas for all forms
    - Create loginSchema with email and password validation
    - Create restaurantSchema with name, address, phone, email, adminId validation
    - Create menuItemSchema with name, description, price, categoryId validation
    - Create menuCategorySchema, tableSchema, orderSchema
    - Ensure all error messages are user-friendly
    - _Requirements: 6.2, 6.9, 6.10, 6.11_

  - [ ]* 6.2 Write property-based tests for validation schemas
    - **Property 2: Email validation correctness**
    - **Validates: Requirements 6.9**
    - Test email validation with RFC 5322 compliant addresses
    - **Property 3: Password validation requirements**
    - **Validates: Requirements 6.10**
    - Test password complexity requirements
    - **Property 4: Round-trip consistency for all schemas**
    - **Validates: Requirements 28.8**
    - Test parse → serialize → parse produces equivalent object
    - _Requirements: 28.1, 28.7_

  - [ ] 6.3 Create reusable form field components
    - Create FormInput, FormSelect, FormCheckbox, FormRadio, FormTextarea, FormFileUpload
    - Integrate with React Hook Form Controller
    - Display field-level error messages
    - Support all input states from design system
    - _Requirements: 6.8, 6.9_

  - [ ]* 6.4 Write unit tests for form components
    - Test error messages display correctly
    - Test field revalidation on change
    - Test form submission with valid/invalid data
    - _Requirements: 29.3_

  - [ ] 6.5 Create form submission utilities
    - Implement handleFormSubmit wrapper with loading state
    - Implement form error handling and toast notifications
    - Disable submit button during submission
    - _Requirements: 6.5, 6.6, 6.7_


- [ ] 7. Real-Time Communication with Socket.IO
  - [ ] 7.1 Create useSocket hook for WebSocket connection management
    - Initialize Socket.IO client with authentication token
    - Implement reconnection logic with exponential backoff
    - Handle connect, disconnect, and reconnect events
    - Sync missed updates on reconnection by invalidating queries
    - _Requirements: 5.1, 5.4, 5.5, 5.6_

  - [ ] 7.2 Create useOrderEvents hook for real-time order updates
    - Subscribe to order:new and order:status-changed events
    - Update React Query cache with new order data
    - Display toast notifications for new orders
    - Play notification sound for new orders
    - Unsubscribe on component unmount
    - _Requirements: 5.2, 5.3, 5.7, 5.8_

  - [ ]* 7.3 Write integration tests for real-time events
    - Mock Socket.IO events
    - Test order:new event updates cache and displays notification
    - Test order:status-changed event invalidates queries
    - Test reconnection syncs missed updates
    - _Requirements: 30.5, 30.7_

- [ ] 8. State Management with Zustand
  - [ ] 8.1 Create cart store for customer orders
    - Implement addItem, removeItem, updateQuantity, clearCart actions
    - Implement setContext for restaurantId and tableId
    - Implement getTotal computed value
    - Persist cart to localStorage
    - _Requirements: 7.1, 7.2, 7.5, 7.6_

  - [ ] 8.2 Create preferences store for user settings
    - Store theme, language, notification preferences
    - Persist to localStorage
    - _Requirements: 7.2, 7.4, 7.6_

  - [ ]* 8.3 Write unit tests for all Zustand stores
    - Test cart store actions update state correctly
    - Test cart persistence to localStorage
    - Test preferences store persistence
    - _Requirements: 28.3_


- [ ] 9. Layout Components and Navigation
  - [ ] 9.1 Create Sidebar component with navigation items
    - Display logo, navigation links with icons, and user profile
    - Highlight active route with gradient background and left border indicator
    - Support badge counts on navigation items
    - Implement exact theme styling from design tokens
    - _Requirements: 8.1, 8.14_

  - [ ] 9.2 Create Topbar component with breadcrumbs and actions
    - Display breadcrumb navigation
    - Display notification bell with unread count
    - Display user menu dropdown
    - Implement sticky positioning with backdrop blur
    - _Requirements: 54.1, 54.2, 54.3, 38.1_

  - [ ] 9.3 Create root layout with ErrorBoundary and providers
    - Wrap app with QueryClientProvider, Toaster, and theme provider
    - Implement global ErrorBoundary for React errors
    - Create error.tsx for global error page
    - _Requirements: 21.1, 21.2, 21.3, 21.10_

  - [ ] 9.4 Create role-specific layouts for (super-admin), (restaurant), and (customer) route groups
    - Super admin layout with sidebar navigation
    - Restaurant admin layout with sidebar navigation
    - Customer layout with minimal header
    - _Requirements: 1.4_

  - [ ]* 9.5 Write component tests for layout components
    - Test Sidebar highlights active route
    - Test Topbar displays breadcrumbs correctly
    - Test ErrorBoundary catches and displays errors
    - _Requirements: 29.1, 29.2_

- [ ] 10. Checkpoint - Core Infrastructure Complete
  - Ensure all tests pass for design system, auth, API client, and forms
  - Verify theme tokens are correctly applied across all components
  - Test login flow end-to-end manually
  - Ask the user if questions arise or if any adjustments are needed


- [ ] 11. Super Admin Dashboard
  - [ ] 11.1 Create dashboard page with key metrics cards
    - Display total restaurants, total orders, total revenue, active users
    - Fetch analytics data using React Query
    - Display skeleton loaders while loading
    - Auto-refresh data every 60 seconds
    - _Requirements: 10.1, 10.6, 10.7, 10.8_

  - [ ] 11.2 Create revenue trend chart using Recharts
    - Display daily revenue for last 30 days as line chart
    - Apply theme colors to chart
    - Make chart responsive
    - _Requirements: 10.2, 10.9, 10.10_

  - [ ] 11.3 Create orders by status chart
    - Display order volume by status as bar or pie chart
    - _Requirements: 10.3_

  - [ ] 11.4 Create top restaurants table
    - Display highest performing restaurants by revenue
    - Support sorting and pagination
    - _Requirements: 10.4_

  - [ ] 11.5 Create recent activity feed
    - Display latest system events with timestamps
    - _Requirements: 10.5_

  - [ ]* 11.6 Write integration test for dashboard
    - Mock analytics API responses
    - Test metrics display correctly
    - Test charts render with data
    - _Requirements: 30.1_


- [ ] 12. Super Admin - Restaurant Management
  - [ ] 12.1 Create restaurants list page with table
    - Display paginated table with columns: name, location, status, admin, actions
    - Implement search input with debouncing
    - Implement status filter dropdown
    - _Requirements: 11.1, 11.2, 39.1, 39.2, 39.4_

  - [ ] 12.2 Create restaurant form modal for create/edit
    - Use React Hook Form with restaurantSchema validation
    - Pre-fill form data for edit mode
    - Support admin user selection dropdown
    - _Requirements: 11.3, 11.4, 11.5, 11.6, 11.7_

  - [ ] 12.3 Implement restaurant CRUD operations
    - Wire create, update, delete mutations to API
    - Display confirmation dialog for delete
    - Show success/error toasts
    - Refresh list after operations
    - _Requirements: 11.5, 11.8, 11.9, 11.10_

  - [ ]* 12.4 Write integration test for restaurant CRUD
    - Test create restaurant flow: open modal, fill form, submit, verify in list
    - Test update restaurant flow
    - Test delete restaurant with confirmation
    - _Requirements: 30.2_

- [ ] 13. Super Admin - Admin User Management
  - [ ] 13.1 Create admin users list page with table
    - Display paginated table with columns: name, email, role, status, actions
    - Implement search and filter functionality
    - _Requirements: 12.1, 12.2_

  - [ ] 13.2 Create admin user form modal for create/edit
    - Validate email uniqueness
    - Support role selection (SUPER_ADMIN, RESTAURANT_ADMIN)
    - Support status toggle (active/inactive)
    - _Requirements: 12.3, 12.4, 12.5, 12.6, 12.8_

  - [ ] 13.3 Implement admin user CRUD operations
    - Prevent super admin from deleting their own account
    - Display confirmation dialog for delete
    - _Requirements: 12.7, 12.9, 12.10, 12.11_

  - [ ]* 13.4 Write integration test for admin user management
    - Test create admin user flow
    - Test role assignment
    - Test delete prevention for own account
    - _Requirements: 30.2_


- [ ] 14. Restaurant Admin Dashboard
  - [ ] 14.1 Create restaurant dashboard page with metrics
    - Display today's orders, today's revenue, pending orders, completed orders
    - Fetch restaurant-specific analytics
    - Auto-refresh every 30 seconds
    - _Requirements: 13.1, 13.6, 13.7, 13.8_

  - [ ] 14.2 Create revenue trend chart for restaurant
    - Display daily revenue for last 30 days
    - _Requirements: 13.2_

  - [ ] 14.3 Create orders by status chart
    - Display distribution of order statuses
    - _Requirements: 13.3_

  - [ ] 14.4 Create popular items table
    - Display top 10 menu items by order count
    - _Requirements: 13.4_

  - [ ] 14.5 Create recent orders list
    - Display latest 10 orders with status badges
    - _Requirements: 13.5_

  - [ ]* 14.6 Write integration test for restaurant dashboard
    - Mock restaurant analytics API
    - Test metrics and charts display correctly
    - _Requirements: 30.1_

- [ ] 15. Kitchen Display System (KDS)
  - [ ] 15.1 Create KDS page with order columns
    - Display orders grouped by status: NEW, PREPARING, READY, COMPLETED
    - Use grid layout with order cards
    - _Requirements: 14.1, 14.2_

  - [ ] 15.2 Create OrderCard component
    - Display order number, table number, items, quantities, special instructions, timestamp
    - Display elapsed time with warning color if > 15 minutes
    - Provide action buttons to change status
    - _Requirements: 14.4, 14.8, 14.9_

  - [ ] 15.3 Implement order status change functionality
    - Call API to update order status
    - Move card to appropriate column with animation
    - Display toast on success/error
    - _Requirements: 14.5, 14.6, 14.7_

  - [ ] 15.4 Integrate real-time order updates
    - Use useOrderEvents hook to subscribe to new orders
    - Add new order cards with notification sound
    - Update order cards when status changes
    - _Requirements: 14.3, 5.2, 5.3_

  - [ ] 15.5 Implement KDS filters and auto-refresh
    - Add filter for table number and time range
    - Implement auto-refresh every 10 seconds as fallback
    - _Requirements: 14.10, 14.11_

  - [ ]* 15.6 Write integration test for KDS
    - Mock order data and WebSocket events
    - Test order card displays correctly
    - Test status change updates UI
    - Test real-time new order notification
    - _Requirements: 30.5_


- [ ] 16. Menu Management
  - [ ] 16.1 Create menu management page with two-column layout
    - Left column: categories list with drag-and-drop reordering
    - Right column: items list for selected category with drag-and-drop
    - _Requirements: 15.1, 15.8_

  - [ ] 16.2 Implement menu category CRUD operations
    - Create, read, update, delete categories
    - Reorder categories using dnd-kit
    - Confirm before deleting category with items
    - _Requirements: 15.2, 15.9_

  - [ ] 16.3 Create menu item form modal
    - Support all fields: name, description, price, category, image, AR model, dietary tags, availability
    - Validate required fields and data types
    - _Requirements: 15.3, 15.4, 15.5_

  - [ ] 16.4 Implement image upload component
    - Support drag-and-drop file upload
    - Validate image format (JPEG, PNG, WebP) and size (< 5MB)
    - Display image preview
    - Compress image before upload
    - _Requirements: 15.6, 15.7, 36.1, 36.2, 36.3, 36.5_

  - [ ] 16.5 Implement menu item CRUD operations
    - Create, read, update, delete menu items
    - Reorder items within category
    - Support bulk operations: enable/disable, change category
    - _Requirements: 15.3, 15.8, 15.10_

  - [ ]* 16.6 Write integration test for menu management
    - Test create category and item flow
    - Test drag-and-drop reordering
    - Test image upload
    - Test bulk operations
    - _Requirements: 30.3_

- [ ] 17. Checkpoint - Admin Portals Complete
  - Ensure all tests pass for super admin and restaurant admin features
  - Test all CRUD operations manually
  - Verify real-time updates work in KDS
  - Ask the user if questions arise or if any adjustments are needed


- [ ] 18. Table Management and QR Code Generation
  - [ ] 18.1 Create tables list page
    - Display all tables with table number, seating capacity, QR code preview, actions
    - _Requirements: 16.1_

  - [ ] 18.2 Implement table CRUD operations
    - Create, read, update, delete tables
    - Validate table number and seating capacity
    - _Requirements: 16.2, 16.3_

  - [ ] 18.3 Implement QR code generation
    - Generate unique QR code for each table linking to customer menu
    - Include restaurantId and tableId in QR code URL
    - Display QR code in table list
    - _Requirements: 16.4, 16.8_

  - [ ] 18.4 Implement QR code download and print
    - Provide download button to save QR code as PNG
    - Provide print button with print-optimized layout
    - Provide bulk download as ZIP file
    - _Requirements: 16.5, 16.6, 16.7_

  - [ ] 18.5 Invalidate QR codes on table deletion
    - Ensure deleted table QR codes no longer work
    - _Requirements: 16.9_

  - [ ]* 18.6 Write integration test for table management
    - Test create table and QR code generation
    - Test QR code download
    - _Requirements: 30.3_


- [ ] 19. Customer QR Menu Viewer
  - [ ] 19.1 Create customer menu page route with restaurantId and tableId params
    - Extract restaurant and table context from URL
    - Fetch restaurant and menu data
    - Initialize cart with restaurant and table context
    - _Requirements: 17.1, 17.9_

  - [ ] 19.2 Create menu header with restaurant info
    - Display restaurant name, logo, description
    - Display sticky header with cart button while scrolling
    - _Requirements: 17.2, 17.10_

  - [ ] 19.3 Create category tabs with horizontal scroll
    - Display categories as scrollable tab bar
    - Scroll to category section on tab click
    - _Requirements: 17.3, 17.4_

  - [ ] 19.4 Create MenuItemCard component
    - Display item image, name, description, price, dietary tags
    - Display "Add to Cart" button
    - Display "View in AR" button if AR model URL exists
    - _Requirements: 17.5, 17.6, 18.1_

  - [ ] 19.5 Implement add to cart functionality
    - Open modal with item details, quantity selector, special instructions
    - Add item to cart store
    - Update cart button with item count and total
    - _Requirements: 17.7, 17.8_

  - [ ] 19.6 Persist cart state to localStorage
    - Save cart items, restaurant, and table context
    - Restore cart on page reload
    - _Requirements: 17.9_

  - [ ]* 19.7 Write integration test for menu viewer
    - Test menu loads with restaurant and table context
    - Test add to cart flow
    - Test cart persistence
    - _Requirements: 30.4_


- [ ] 20. AR Menu Viewer
  - [ ] 20.1 Create ARViewer component using Google Model Viewer
    - Load 3D model from AR model URL
    - Support rotate, zoom, pan gestures
    - Display loading indicator while model loads
    - _Requirements: 18.2, 18.3, 18.4, 18.6_

  - [ ] 20.2 Implement AR mode for supported devices
    - Detect AR support on device
    - Provide "View in Your Space" button for AR-capable devices
    - Launch AR mode using Model Viewer AR features
    - _Requirements: 18.5_

  - [ ] 20.3 Implement error handling for AR viewer
    - Display error message if model fails to load
    - Fallback to item image on error
    - Provide close button to exit viewer
    - _Requirements: 18.7, 18.8_

  - [ ]* 20.4 Write component test for AR viewer
    - Test model loads and displays
    - Test error fallback
    - Test close button
    - _Requirements: 29.1_

- [ ] 21. Customer Cart and Checkout
  - [ ] 21.1 Create cart modal/page
    - Display all cart items with image, name, quantity, price, special instructions
    - Display subtotal, tax, and total
    - _Requirements: 19.1, 19.2, 19.5_

  - [ ] 21.2 Implement cart item management
    - Provide quantity adjustment buttons (increase, decrease)
    - Provide remove button for each item
    - Update totals in real-time
    - _Requirements: 19.3, 19.4_

  - [ ] 21.3 Implement order placement
    - Validate cart is not empty
    - Submit order with items, table number, special instructions
    - Clear cart on success
    - Display success message with order number
    - Navigate to order tracking page
    - _Requirements: 19.6, 19.7, 19.8, 19.9_

  - [ ] 21.4 Handle order placement errors
    - Display error message on failure
    - Keep cart intact for retry
    - _Requirements: 19.10_

  - [ ]* 21.5 Write integration test for cart and checkout
    - Test add items to cart
    - Test quantity adjustment
    - Test order placement flow
    - Test cart clearing on success
    - _Requirements: 30.4_


- [ ] 22. Customer Order Tracking
  - [ ] 22.1 Create order tracking page with order number param
    - Fetch order details from API
    - Display order status with visual progress indicator
    - Display order items, quantities, total, estimated time
    - _Requirements: 20.1, 20.2, 20.3_

  - [ ] 22.2 Implement real-time order status updates
    - Subscribe to order status change events via WebSocket
    - Update progress indicator when status changes
    - Display notification when order is ready
    - _Requirements: 20.4, 20.5_

  - [ ] 22.3 Implement additional features
    - Provide "Call Waiter" button
    - Allow bookmarking/sharing order tracking URL
    - Auto-refresh every 15 seconds as fallback
    - _Requirements: 20.6, 20.7, 20.8_

  - [ ]* 22.4 Write integration test for order tracking
    - Mock order data and WebSocket events
    - Test status updates in real-time
    - Test notification display
    - _Requirements: 30.4_

- [ ] 23. Checkpoint - Customer Portal Complete
  - Ensure all tests pass for customer features
  - Test complete customer journey: scan QR → browse menu → add to cart → place order → track order
  - Verify AR viewer works on supported devices
  - Ask the user if questions arise or if any adjustments are needed


- [ ] 24. Error Handling and User Feedback
  - [ ] 24.1 Implement Toast notification system
    - Integrate Sonner for toast notifications
    - Create toast utility with success, error, warning, info methods
    - Style toasts with theme colors
    - Configure auto-dismiss and manual close
    - _Requirements: 21.4, 21.5, 21.6, 21.7_

  - [ ] 24.2 Create global error pages
    - Create 404 Not Found page with navigation links
    - Create unauthorized page for 403 errors
    - Create session expired page for token expiration
    - _Requirements: 21.10_

  - [ ] 24.3 Implement network error handling
    - Display toast with "Retry" button on network errors
    - _Requirements: 21.8_

  - [ ]* 24.4 Write tests for error handling
    - Test ErrorBoundary catches React errors
    - Test toast notifications display correctly
    - Test error pages render
    - _Requirements: 29.5_

- [ ] 25. Loading States and Skeletons
  - [ ] 25.1 Create skeleton loader components
    - Create SkeletonCard, SkeletonTable, SkeletonText, SkeletonChart
    - Match skeleton shapes to actual content
    - _Requirements: 22.1, 22.2_

  - [ ] 25.2 Implement loading states across the app
    - Display skeletons while fetching data
    - Display spinner in buttons during actions
    - Display loading bar for background fetching
    - Disable form fields during submission
    - _Requirements: 22.3, 22.4, 22.5, 22.6, 22.7_

  - [ ] 25.3 Ensure loading states are accessible
    - Add appropriate ARIA labels for loading states
    - _Requirements: 22.8_

  - [ ]* 25.4 Write tests for loading states
    - Test skeletons display while loading
    - Test button spinner during actions
    - _Requirements: 29.4_


- [ ] 26. Accessibility Implementation
  - [ ] 26.1 Implement keyboard navigation
    - Ensure all interactive elements are keyboard accessible
    - Add visible focus indicators matching theme
    - Implement skip navigation links
    - _Requirements: 23.2, 23.7_

  - [ ] 26.2 Add ARIA labels and attributes
    - Add ARIA labels for icons and buttons without text
    - Add ARIA live regions for dynamic content
    - Ensure proper heading hierarchy
    - _Requirements: 23.3, 23.5, 23.9_

  - [ ] 26.3 Implement form accessibility
    - Associate all inputs with labels
    - Ensure error messages are announced
    - _Requirements: 23.6_

  - [ ] 26.4 Implement modal focus management
    - Trap focus within modals
    - Return focus to trigger on close
    - _Requirements: 23.10_

  - [ ] 26.5 Ensure color contrast compliance
    - Verify all text meets WCAG AA contrast ratios
    - Test with contrast checking tools
    - _Requirements: 23.8_

  - [ ]* 26.6 Write accessibility tests
    - Test keyboard navigation with React Testing Library
    - Test ARIA attributes are present
    - Test focus management in modals
    - _Requirements: 29.6_

- [ ] 27. Responsive Design Implementation
  - [ ] 27.1 Implement mobile-first responsive layouts
    - Define breakpoints: mobile (< 640px), tablet (640-1024px), desktop (> 1024px)
    - Adapt all pages for mobile devices
    - _Requirements: 24.1, 24.2, 24.3_

  - [ ] 27.2 Implement responsive navigation
    - Create hamburger menu for mobile
    - Ensure touch targets are 44x44px minimum
    - _Requirements: 24.5, 24.6_

  - [ ] 27.3 Optimize images and tables for mobile
    - Use next/image with responsive sizing
    - Make tables horizontally scrollable on small screens
    - _Requirements: 24.7, 24.8_

  - [ ] 27.4 Test on multiple devices and browsers
    - Test on iOS Safari, Android Chrome, desktop browsers
    - _Requirements: 24.9_


- [ ] 28. Performance Optimization
  - [ ] 28.1 Implement code splitting and lazy loading
    - Use Next.js automatic code splitting
    - Lazy load heavy components (charts, AR viewer) with React.lazy and Suspense
    - _Requirements: 25.5, 25.6_

  - [ ] 28.2 Optimize images
    - Use next/image for automatic optimization
    - Configure WebP and AVIF format support
    - _Requirements: 25.7_

  - [ ] 28.3 Optimize fonts
    - Use next/font with font-display: swap
    - Preload critical fonts
    - _Requirements: 25.8_

  - [ ] 28.4 Implement performance best practices
    - Implement infinite scrolling or pagination for large lists
    - Debounce search inputs (300ms)
    - Use React Query caching to avoid redundant requests
    - Monitor bundle size (< 200KB gzipped)
    - _Requirements: 25.9, 25.10, 25.11, 25.12_

  - [ ] 28.5 Run Lighthouse audits
    - Achieve performance score 90+
    - Achieve FCP < 1.5s, TTI < 3.5s, CLS < 0.1
    - _Requirements: 25.1, 25.2, 25.3, 25.4_

- [ ] 29. Security Implementation
  - [ ] 29.1 Implement input sanitization
    - Use DOMPurify to sanitize user inputs
    - Validate all data from API before rendering
    - _Requirements: 26.1, 26.6_

  - [ ] 29.2 Configure security headers
    - Set up Content Security Policy (CSP)
    - Ensure HTTPS for all API communication
    - Implement CSRF protection
    - _Requirements: 26.2, 26.4, 26.5_

  - [ ] 29.3 Implement additional security measures
    - Never expose secrets in client code
    - Implement client-side rate limiting
    - Use secure random generation for tokens
    - Clear sensitive data from memory
    - _Requirements: 26.3, 26.7, 26.8, 26.9_

  - [ ]* 29.4 Write security tests
    - Test XSS prevention with malicious inputs
    - Test CSRF protection
    - _Requirements: 28.1_


- [ ] 30. Additional Features - Search, Filtering, and Pagination
  - [ ] 30.1 Implement search functionality
    - Add search inputs to all list pages
    - Debounce search by 300ms
    - Highlight search terms in results
    - Persist search to URL query params
    - _Requirements: 39.1, 39.2, 39.3, 39.5_

  - [ ] 30.2 Implement filtering
    - Add filter dropdowns for status, role, category, date range
    - Display active filter count badge
    - Provide "Clear all filters" button
    - Persist filters to URL
    - _Requirements: 39.4, 39.5, 39.6, 39.7, 39.8, 39.9_

  - [ ] 30.3 Implement pagination
    - Add pagination controls with previous, next, page numbers, page size selector
    - Display total count and current range
    - Persist page and page size to URL
    - Scroll to top on page change
    - _Requirements: 40.1, 40.2, 40.3, 40.4, 40.9_

  - [ ] 30.4 Implement infinite scroll for activity feeds
    - Load next page when scrolling near bottom
    - Display loading indicator
    - Prevent duplicate API calls
    - _Requirements: 40.5, 40.6, 40.7, 40.8_

  - [ ]* 30.5 Write tests for search and filtering
    - Test search debouncing
    - Test filter application
    - Test URL persistence
    - _Requirements: 30.8_


- [ ] 31. Additional Features - Bulk Operations and Confirmations
  - [ ] 31.1 Implement bulk selection
    - Add checkboxes to tables for multi-select
    - Add "Select all" checkbox in header
    - Display bulk actions toolbar with selected count
    - _Requirements: 55.1, 55.2, 55.3, 55.4_

  - [ ] 31.2 Implement bulk operations
    - Support bulk delete, enable/disable, change category, export
    - Display confirmation dialog with affected item count
    - Show progress indicator during bulk operations
    - Display summary of successful/failed operations
    - _Requirements: 55.5, 55.6, 55.7, 55.8_

  - [ ] 31.3 Implement confirmation dialogs
    - Create reusable ConfirmDialog component
    - Use warning colors for destructive actions
    - Focus cancel button by default
    - Support ESC key to close
    - Require typing confirmation phrase for critical actions
    - _Requirements: 52.1, 52.2, 52.3, 52.4, 52.5, 52.6, 52.7, 52.8, 52.9_

  - [ ]* 31.4 Write tests for bulk operations
    - Test bulk selection
    - Test bulk delete with confirmation
    - Test confirmation dialog behavior
    - _Requirements: 30.8_

- [ ] 32. Additional Features - Empty States and Breadcrumbs
  - [ ] 32.1 Create empty state components
    - Include illustration/icon, descriptive message, call-to-action button
    - Differentiate empty vs loading vs error states
    - Provide contextual empty states for filtered results
    - _Requirements: 53.1, 53.2, 53.3, 53.4, 53.5, 53.6, 53.7, 53.8_

  - [ ] 32.2 Implement breadcrumb navigation
    - Display breadcrumbs on all pages except home
    - Make breadcrumb items clickable
    - Highlight current page
    - Truncate long labels with ellipsis
    - Collapse on mobile
    - _Requirements: 54.1, 54.2, 54.3, 54.4, 54.5, 54.6, 54.7_


- [ ] 33. Additional Features - Notifications and Profile
  - [ ] 33.1 Implement notification system
    - Display notification bell with unread count badge
    - Create notifications dropdown with recent notifications
    - Mark notifications as read on view
    - Provide "Mark all as read" button
    - Subscribe to real-time notifications via WebSocket
    - Persist notifications to localStorage
    - _Requirements: 38.1, 38.2, 38.3, 38.4, 38.5, 38.6, 38.7, 38.8, 38.9_

  - [ ] 33.2 Create profile management page
    - Display current user information
    - Provide form to update name and avatar
    - Provide change password form with validation
    - Provide settings for theme, language, notification preferences
    - _Requirements: 35.1, 35.2, 35.3, 35.4, 35.5, 35.6, 35.7, 35.8, 35.9, 35.10_

  - [ ]* 33.3 Write tests for notifications and profile
    - Test notification display and marking as read
    - Test profile update flow
    - Test password change validation
    - _Requirements: 30.8_

- [ ] 34. Additional Features - Data Export and Activity Logs
  - [ ] 34.1 Implement data export functionality
    - Add export buttons to list pages
    - Generate CSV files with proper headers
    - Include timestamp in filename
    - Support date range filters for exports
    - Display loading indicator during export
    - _Requirements: 37.1, 37.2, 37.3, 37.4, 37.5, 37.6, 37.7, 37.8, 37.9_

  - [ ] 34.2 Create activity log pages
    - Display system-wide activity log for super admins
    - Display restaurant-specific activity log for restaurant admins
    - Show timestamp, user, action type, entity, changes
    - Implement filters and search for activity logs
    - Support pagination and export
    - _Requirements: 58.1, 58.2, 58.3, 58.4, 58.5, 58.6, 58.7, 58.8_

  - [ ]* 34.3 Write tests for export and activity logs
    - Test CSV generation
    - Test activity log display and filtering
    - _Requirements: 30.8_


- [ ] 35. Additional Features - Animations, Tooltips, and Keyboard Shortcuts
  - [ ] 35.1 Implement animations and transitions
    - Use CSS transitions for hover, focus, active states
    - Use Framer Motion for complex animations (modals, page transitions, list reordering)
    - Respect prefers-reduced-motion media query
    - Use hardware-accelerated properties (transform, opacity)
    - _Requirements: 47.1, 47.2, 47.3, 47.4, 47.5, 47.6, 47.7, 47.8, 47.9, 47.10_

  - [ ] 35.2 Implement tooltips and contextual help
    - Add tooltips for icons and buttons without text
    - Display tooltips on hover and keyboard focus
    - Position tooltips intelligently to avoid overflow
    - Add help icons with explanatory tooltips for complex fields
    - _Requirements: 56.1, 56.2, 56.3, 56.4, 56.5, 56.7, 56.8_

  - [ ] 35.3 Implement keyboard shortcuts
    - Add shortcuts for common actions: save (Ctrl+S), search (Ctrl+K), close modal (ESC)
    - Create keyboard shortcuts help dialog (? key)
    - Prevent conflicts with browser shortcuts
    - Disable shortcuts when focus is in text inputs
    - _Requirements: 50.1, 50.2, 50.3, 50.4, 50.5, 50.6, 50.8_

  - [ ]* 35.4 Write tests for animations and interactions
    - Test animations respect reduced motion preference
    - Test tooltips display on hover and focus
    - Test keyboard shortcuts trigger actions
    - _Requirements: 29.2_

- [ ] 36. Checkpoint - Additional Features Complete
  - Ensure all tests pass for additional features
  - Test search, filtering, pagination, bulk operations manually
  - Verify animations and keyboard shortcuts work correctly
  - Ask the user if questions arise or if any adjustments are needed


- [ ] 37. Internationalization and SEO
  - [ ] 37.1 Set up internationalization (i18n)
    - Install and configure next-intl or react-i18next
    - Create translation files for English (default)
    - Provide language selector in settings
    - Persist language preference to localStorage
    - Format dates, times, numbers according to locale
    - _Requirements: 33.1, 33.2, 33.3, 33.4, 33.5, 33.6, 33.7, 33.8, 33.9_

  - [ ] 37.2 Implement SEO optimization
    - Add descriptive title and meta description tags to all pages
    - Add Open Graph and Twitter Card tags
    - Generate sitemap.xml and robots.txt
    - Use semantic HTML5 elements
    - Add structured data (JSON-LD) for restaurant pages
    - _Requirements: 32.1, 32.2, 32.3, 32.4, 32.5, 32.6, 32.7, 32.8, 32.9_

  - [ ]* 37.3 Write tests for i18n
    - Test language switching
    - Test translation fallback to English
    - _Requirements: 30.8_

- [ ] 38. Analytics and Monitoring
  - [ ] 38.1 Set up analytics infrastructure
    - Create analytics abstraction layer
    - Track page views on route changes
    - Track user interactions (button clicks, form submissions, errors)
    - Track performance metrics (page load, API response time)
    - _Requirements: 34.1, 34.2, 34.3, 34.4_

  - [ ] 38.2 Implement error monitoring
    - Log client-side errors to monitoring service in production
    - Include error context: user agent, route, component stack, timestamp
    - _Requirements: 34.8, 34.9_

  - [ ] 38.3 Implement privacy controls
    - Respect user privacy preferences
    - Provide opt-out mechanisms
    - Don't track PII without consent
    - _Requirements: 34.6, 34.7_


- [ ] 39. PWA and Offline Support
  - [ ] 39.1 Implement Progressive Web App features
    - Register service worker for offline support
    - Cache static assets for offline access
    - Cache API responses using React Query
    - Create manifest.json with app metadata
    - Provide app icons in multiple sizes
    - _Requirements: 41.1, 41.2, 41.3, 41.7, 41.8, 41.9_

  - [ ] 39.2 Implement offline functionality
    - Display offline mode banner when connection is lost
    - Allow viewing cached data offline
    - Queue mutations for execution when connection restored
    - Sync queued mutations when connection restored
    - _Requirements: 41.4, 41.5, 41.6, 41.10_

  - [ ]* 39.3 Write tests for offline support
    - Test service worker registration
    - Test offline mode detection
    - Test mutation queuing
    - _Requirements: 30.8_

- [ ] 40. Print Styles and Browser Compatibility
  - [ ] 40.1 Implement print styles
    - Create print-specific CSS with @media print
    - Hide navigation and interactive elements when printing
    - Use black text on white background for print
    - Expand collapsed sections for print
    - Add page breaks at logical sections
    - Display full URLs for links
    - Add print buttons to relevant pages
    - _Requirements: 48.1, 48.2, 48.3, 48.4, 48.5, 48.6, 48.7, 48.8_

  - [ ] 40.2 Ensure browser compatibility
    - Configure Babel/SWC for transpilation
    - Use PostCSS with autoprefixer
    - Provide polyfills for unsupported features
    - Detect unsupported browsers and show warning
    - Test on Chrome, Firefox, Safari, Edge, iOS Safari, Android Chrome
    - _Requirements: 46.1, 46.2, 46.3, 46.4, 46.5, 46.6, 46.7, 46.8, 46.9_


- [ ] 41. End-to-End Testing
  - [ ] 41.1 Write E2E test for super admin journey
    - Test login as super admin
    - Test navigate to restaurants page
    - Test create new restaurant
    - Test verify restaurant appears in list
    - Test logout
    - _Requirements: 31.2_

  - [ ] 41.2 Write E2E test for restaurant admin journey
    - Test login as restaurant admin
    - Test navigate to KDS
    - Test view orders
    - Test change order status
    - Test verify status change persists
    - _Requirements: 31.3_

  - [ ] 41.3 Write E2E test for customer journey
    - Test scan QR code (navigate to menu with params)
    - Test browse menu
    - Test add items to cart
    - Test place order
    - Test track order status
    - _Requirements: 31.4_

  - [ ] 41.4 Write E2E test for menu management
    - Test login as restaurant admin
    - Test create category
    - Test create item with image upload
    - Test verify item appears on customer menu
    - _Requirements: 31.5_

  - [ ] 41.5 Write E2E tests for edge cases
    - Test invalid credentials
    - Test session expiration
    - Test unauthorized access attempts
    - _Requirements: 31.6_

  - [ ] 41.6 Configure E2E tests for multiple browsers and viewports
    - Run tests in Chromium, Firefox, WebKit
    - Test mobile and desktop viewports
    - Capture screenshots on failures
    - _Requirements: 31.1, 31.7, 31.8_

  - [ ] 41.7 Set up test database with seed data
    - Create test data fixtures
    - Run E2E tests against test database
    - _Requirements: 31.9_


- [ ] 42. Documentation
  - [ ] 42.1 Create comprehensive README.md
    - Project overview and features
    - Prerequisites and dependencies
    - Setup instructions (clone, install, configure)
    - Development commands (dev, build, test, lint)
    - Environment variables documentation
    - Deployment instructions
    - _Requirements: 43.1_

  - [ ] 42.2 Create ARCHITECTURE.md
    - Folder structure explanation
    - Design decisions and patterns
    - Technology stack rationale
    - State management strategy
    - API client architecture
    - _Requirements: 43.2_

  - [ ] 42.3 Create CONTRIBUTING.md
    - Code style guidelines
    - Git workflow and branching strategy
    - Pull request process
    - Testing requirements
    - _Requirements: 43.3_

  - [ ] 42.4 Add JSDoc comments to complex functions
    - Document custom hooks with usage examples
    - Document utility functions with parameters and return types
    - Document complex algorithms
    - _Requirements: 43.4, 43.5, 43.8_

  - [ ] 42.5 Create DEPLOYMENT.md
    - Deployment instructions for different environments
    - Docker deployment guide
    - CI/CD pipeline documentation
    - Environment-specific configurations
    - _Requirements: 43.6_

  - [ ] 42.6 Create CHANGELOG.md
    - Track version history
    - Document breaking changes
    - Document new features and bug fixes
    - _Requirements: 43.9_

  - [ ]* 42.7 Set up Storybook for design system (optional)
    - Document all UI components with examples
    - Show all component variants and states
    - Provide interactive playground
    - _Requirements: 8.16, 43.10_


- [ ] 43. Build Configuration and Deployment
  - [ ] 43.1 Configure production build optimization
    - Enable minification and tree shaking
    - Generate source maps for production debugging
    - Configure bundle analysis
    - Set bundle size thresholds
    - _Requirements: 42.5, 42.6, 42.7_

  - [ ] 43.2 Configure Next.js for optimal rendering
    - Use static generation for public pages
    - Use server-side rendering for authenticated pages
    - Configure image optimization
    - _Requirements: 42.8, 42.9_

  - [ ] 43.3 Create Docker configuration
    - Create Dockerfile for production deployment
    - Create docker-compose.yml for local development
    - Optimize Docker image size
    - _Requirements: 42.10, 45.1, 45.2_

  - [ ] 43.4 Set up CI/CD pipeline
    - Create GitHub Actions or GitLab CI configuration
    - Run linting, type checking, tests in CI
    - Build production bundle in CI
    - Deploy to staging on develop branch merge
    - Deploy to production on main branch merge
    - Run E2E tests against staging before production
    - _Requirements: 45.3, 45.4, 45.5, 45.6, 45.7, 45.8_

  - [ ] 43.5 Configure error tracking and source maps
    - Upload source maps to error tracking service
    - Configure rollback mechanisms
    - _Requirements: 45.9, 45.10_

  - [ ] 43.6 Validate environment variables at build time
    - Create environment variable validation schema
    - Fail build if required variables are missing
    - _Requirements: 42.3_


- [ ] 44. Code Quality and Final Polish
  - [ ] 44.1 Run comprehensive linting and formatting
    - Fix all ESLint errors and warnings
    - Format all code with Prettier
    - Ensure consistent import ordering
    - Verify no TypeScript any types
    - _Requirements: 44.1, 44.2, 44.3, 44.4, 44.5, 44.8, 44.9, 44.10_

  - [ ] 44.2 Configure Git hooks
    - Set up Husky and lint-staged
    - Run linting and tests on pre-commit
    - Prevent commits with errors
    - _Requirements: 44.6, 44.7_

  - [ ] 44.3 Run final test suite
    - Ensure all unit tests pass
    - Ensure all integration tests pass
    - Ensure all E2E tests pass
    - Verify code coverage meets thresholds (80% utilities, 70% components)
    - Generate coverage reports
    - _Requirements: 27.4, 27.5, 27.10, 27.11, 27.12_

  - [ ] 44.4 Run final Lighthouse audits
    - Verify performance score 90+
    - Verify accessibility score 100
    - Verify best practices score 100
    - Verify SEO score 90+
    - _Requirements: 25.1, 25.2, 25.3, 25.4_

  - [ ] 44.5 Verify WCAG 2.1 AA compliance
    - Run automated accessibility tests
    - Manually test with screen reader
    - Verify keyboard navigation works throughout
    - Verify color contrast meets requirements
    - _Requirements: 23.1, 23.8, 23.12_

  - [ ] 44.6 Final manual testing
    - Test all user journeys end-to-end
    - Test on multiple browsers and devices
    - Test responsive behavior
    - Test error scenarios
    - Test real-time features

- [ ] 45. Final Checkpoint - Production Ready
  - All tests pass with required coverage
  - Lighthouse scores meet targets
  - WCAG compliance verified
  - Documentation complete
  - CI/CD pipeline configured
  - Application is ready for production deployment
  - Ask the user for final review and approval


## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP delivery
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation and user feedback
- Property-based tests validate universal correctness properties
- Unit tests validate specific examples and edge cases
- The implementation uses TypeScript throughout as specified in the design document
- All components follow the exact theme tokens from the SaaS design system
- Real-time features use Socket.IO for WebSocket communication
- State management uses Zustand for global state and React Query for server state
- Forms use React Hook Form with Zod validation schemas
- Testing uses Vitest for unit/integration tests and Playwright for E2E tests

## Implementation Strategy

This plan follows an incremental approach:

1. **Foundation First** (Tasks 1-10): Set up project structure, design system, authentication, API client, and core infrastructure
2. **Admin Portals** (Tasks 11-17): Build super admin and restaurant admin features with full CRUD operations
3. **Customer Portal** (Tasks 18-23): Build customer-facing features including QR menu, AR viewer, cart, and order tracking
4. **Polish and Enhancement** (Tasks 24-36): Add error handling, loading states, accessibility, responsive design, performance optimization, and additional features
5. **Production Readiness** (Tasks 37-45): Implement i18n, SEO, analytics, PWA, E2E tests, documentation, and deployment configuration

Each checkpoint provides an opportunity to validate progress, run tests, and gather user feedback before proceeding to the next phase.
