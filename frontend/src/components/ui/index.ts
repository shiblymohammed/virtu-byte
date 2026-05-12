// ============================================
// UI Component Library - Premium Design System
// Role-agnostic, reusable primitives
// ============================================

// Utilities
export { cn } from "./cn"

// Core Primitives
export { Button } from "./Button"
export type { ButtonProps } from "./Button"

export { default as Badge } from "./Badge"
export type { BadgeProps } from "./Badge"

export { default as Surface } from "./surface"
export type { SurfaceProps } from "./surface"

export { Display, Heading, Text, Body, MonoNumber, Label } from "./typography"
export type { HeadingProps, TextProps, LabelProps } from "./typography"

export { default as Input, Textarea } from "./Input"
export type { InputProps } from "./Input"

export {
  default as Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownLabel,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "./dropdown"

export { default as Toggle } from "./toggle"
export type { ToggleProps } from "./toggle"

export { default as Tooltip } from "./tooltip"
export type { TooltipProps } from "./tooltip"

export { default as Divider } from "./divider"
export type { DividerProps } from "./divider"

export { default as Modal, Modal as ModalRoot, ModalContent, ModalHeader, ModalBody, ModalFooter } from "./modal"
export type { ModalProps } from "./modal"

export { default as CircularProgress } from "./CircularProgress"
export type { CircularProgressProps } from "./CircularProgress"

export { default as Loading, Skeleton } from "./Loading"
export type { LoadingProps } from "./Loading"

// Legacy Components (to be migrated)
export { default as Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./Card"
export type { CardProps } from "./Card"

export { default as Select } from "./Select"
export type { SelectProps } from "./Select"

export { default as StatsCard } from "./StatsCard"
export type { StatsCardProps } from "./StatsCard"

export { default as ChartCard } from "./ChartCard"
export type { ChartCardProps } from "./ChartCard"

export { default as DataTable } from "./data-table"
export type { DataTableProps, Column } from "./data-table"

export { default as EmptyState } from "./empty-state"
export type { EmptyStateProps } from "./empty-state"

export { default as DateRangePicker } from "./DateRangePicker"
export type { DateRangePickerProps } from "./DateRangePicker"

export { default as ImageUpload } from "./ImageUpload"

export { default as NotificationDropdown } from "./notification-dropdown"
export type { NotificationDropdownProps, Notification } from "./notification-dropdown"

export { default as UserDropdown } from "./user-dropdown"
export type { UserDropdownProps } from "./user-dropdown"

// Form System (New — composable, React Hook Form compatible)
export { FormField } from "./form-field"
export { FormLabel } from "./form-label"
export { FormInput } from "./form-input"
export type { FormInputProps } from "./form-input"
export { FormTextarea } from "./form-textarea"
export type { FormTextareaProps } from "./form-textarea"
export { FormSelect } from "./form-select"
export type { FormSelectProps } from "./form-select"
export { Checkbox } from "./checkbox"
export { Switch } from "./switch"
export { FormMessage } from "./form-message"

// Toast System
export { ToastProvider, useToastContext } from "./toast"
export type { Toast } from "./toast"
export { useToast } from "./use-toast"

// Tabs
export { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs"

// Drawer
export { Drawer, DrawerHeader, DrawerContent, DrawerFooter } from "./drawer"
