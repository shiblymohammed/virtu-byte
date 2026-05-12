/**
 * Application-wide constants
 */

// User Roles
export const USER_ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  RESTAURANT_ADMIN: 'RESTAURANT_ADMIN',
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

// Order Status
export const ORDER_STATUS = {
  NEW: 'NEW',
  PREPARING: 'PREPARING',
  READY: 'READY',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
} as const;

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];

// Restaurant Status
export const RESTAURANT_STATUS = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  SUSPENDED: 'SUSPENDED',
} as const;

export type RestaurantStatus = (typeof RESTAURANT_STATUS)[keyof typeof RESTAURANT_STATUS];

// API Routes
export const API_ROUTES = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  RESTAURANTS: '/restaurants',
  USERS: '/users',
  MENU: {
    CATEGORIES: '/menu/categories',
    ITEMS: '/menu/items',
  },
  ORDERS: '/orders',
  TABLES: '/tables',
  ANALYTICS: '/analytics',
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER: 'user',
  CART: 'cart',
  THEME: 'theme',
  PREFERENCES: 'preferences',
} as const;

// Query Keys for React Query
export const QUERY_KEYS = {
  AUTH: ['auth'],
  RESTAURANTS: ['restaurants'],
  RESTAURANT: (id: string) => ['restaurant', id],
  USERS: ['users'],
  USER: (id: string) => ['user', id],
  MENU_CATEGORIES: (restaurantId: string) => ['menu', 'categories', restaurantId],
  MENU_ITEMS: (categoryId: string) => ['menu', 'items', categoryId],
  ORDERS: ['orders'],
  ORDER: (id: string) => ['order', id],
  TABLES: (restaurantId: string) => ['tables', restaurantId],
  ANALYTICS: (restaurantId?: string) => ['analytics', restaurantId],
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;

// File Upload
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  ALLOWED_MODEL_TYPES: ['model/gltf-binary', 'model/gltf+json'],
} as const;

// Timeouts
export const TIMEOUTS = {
  API_REQUEST: 30000, // 30 seconds
  DEBOUNCE: 300, // 300ms
  AUTO_REFRESH: 60000, // 60 seconds
  KDS_REFRESH: 10000, // 10 seconds
  ORDER_WARNING: 15 * 60 * 1000, // 15 minutes
} as const;

// WebSocket Events
export const WS_EVENTS = {
  ORDER_NEW: 'order:new',
  ORDER_STATUS_CHANGED: 'order:status-changed',
  ORDER_UPDATED: 'order:updated',
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  ERROR: 'error',
} as const;
