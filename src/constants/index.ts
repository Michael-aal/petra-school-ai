import type { UserRole, NotificationSettings } from '@/types'

// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
  ENABLE_MOCK_API: import.meta.env.VITE_ENABLE_MOCK_API === 'true',
}

// Brand Configuration
export const BRAND_CONFIG = {
  NAME: 'Petra School AI',
  LOGO: '/logo.svg',
  DESCRIPTION: 'Enterprise School Management & AI Assistant Platform',
  COLORS: {
    PRIMARY: '#1D4ED8',
    SECONDARY: '#DC2626',
    BACKGROUND: '#020617',
    DARK_BACKGROUND: '#030712',
    ACCENT: '#0F172A',
  },
}

// User Roles and Permissions
export const USER_ROLES: Record<UserRole, { label: string; description: string }> = {
  STUDENT: {
    label: 'Student',
    description: 'Access to personal dashboard, assignments, and chat',
  },
  PARENT: {
    label: 'Parent',
    description: 'Access to child performance and school notices',
  },
  TEACHER: {
    label: 'Teacher',
    description: 'Access to class management and student records',
  },
  ADMIN: {
    label: 'Administrator',
    description: 'Full system access and management',
  },
}

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  STUDENT: [
    'view_dashboard',
    'view_assignments',
    'submit_assignment',
    'view_grades',
    'view_attendance',
    'use_chatbot',
    'view_announcements',
    'view_events',
  ],
  PARENT: [
    'view_dashboard',
    'view_child_performance',
    'view_child_attendance',
    'view_child_grades',
    'view_announcements',
    'view_events',
    'use_chatbot',
  ],
  TEACHER: [
    'view_dashboard',
    'manage_classes',
    'manage_students',
    'manage_attendance',
    'manage_assignments',
    'grade_assignments',
    'create_announcements',
    'view_analytics',
  ],
  ADMIN: [
    'manage_users',
    'manage_system',
    'view_analytics',
    'manage_calendar',
    'manage_knowledge_base',
    'manage_announcements',
    'manage_settings',
    'generate_reports',
  ],
}

// Default Notification Settings
export const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  emailNotifications: true,
  smsNotifications: false,
  pushNotifications: true,
  announcementNotifications: true,
  examNotifications: true,
  attendanceNotifications: true,
}

// Announcement Categories
export const ANNOUNCEMENT_CATEGORIES = [
  { value: 'academic', label: 'Academic' },
  { value: 'event', label: 'Event' },
  { value: 'notice', label: 'Notice' },
  { value: 'holiday', label: 'Holiday' },
] as const

// Event Types
export const EVENT_TYPES = [
  { value: 'exam', label: 'Exam', color: '#EF4444' },
  { value: 'holiday', label: 'Holiday', color: '#10B981' },
  { value: 'event', label: 'Event', color: '#3B82F6' },
  { value: 'meeting', label: 'Meeting', color: '#F59E0B' },
] as const

// Attendance Status
export const ATTENDANCE_STATUS = {
  PRESENT: 'present',
  ABSENT: 'absent',
  LEAVE: 'leave',
} as const

// Assignment Status
export const ASSIGNMENT_STATUS = {
  PENDING: 'pending',
  SUBMITTED: 'submitted',
  GRADED: 'graded',
} as const

// Fee Status
export const FEE_STATUS = {
  PAID: 'paid',
  PARTIAL: 'partial',
  PENDING: 'pending',
  OVERDUE: 'overdue',
} as const

// Submission Types
export const SUBMISSION_TYPES = [
  { value: 'text', label: 'Text' },
  { value: 'file', label: 'File' },
  { value: 'both', label: 'Text & File' },
] as const

// Document Types
export const DOCUMENT_TYPES = [
  { value: 'handbook', label: 'School Handbook' },
  { value: 'schedule', label: 'Exam Schedule' },
  { value: 'circular', label: 'Circular' },
  { value: 'curriculum', label: 'Curriculum' },
  { value: 'policy', label: 'Policy' },
] as const

// Routes
export const ROUTES = {
  // Public Routes
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password/:token',

  // Dashboard Routes
  DASHBOARD: '/dashboard',
  STUDENT_DASHBOARD: '/dashboard/student',
  PARENT_DASHBOARD: '/dashboard/parent',
  TEACHER_DASHBOARD: '/dashboard/teacher',
  ADMIN_DASHBOARD: '/dashboard/admin',

  // Chat Routes
  CHAT: '/chat',
  CHAT_SESSION: '/chat/:sessionId',

  // Academic Routes
  ASSIGNMENTS: '/assignments',
  ASSIGNMENT_DETAIL: '/assignments/:id',
  TIMETABLE: '/timetable',
  RESULTS: '/results',
  ATTENDANCE: '/attendance',

  // School Routes
  ANNOUNCEMENTS: '/announcements',
  ANNOUNCEMENT_DETAIL: '/announcements/:id',
  EVENTS: '/events',
  CALENDAR: '/calendar',

  // Admin Routes
  ADMIN: '/admin',
  ADMIN_USERS: '/admin/users',
  ADMIN_ANALYTICS: '/admin/analytics',
  ADMIN_CALENDAR: '/admin/calendar',
  ADMIN_KNOWLEDGE_BASE: '/admin/knowledge-base',
  ADMIN_ANNOUNCEMENTS: '/admin/announcements',
  ADMIN_SETTINGS: '/admin/settings',

  // User Routes
  PROFILE: '/profile',
  SETTINGS: '/settings',
  SECURITY: '/settings/security',
} as const

// Mock Data - Demo Users
export const DEMO_USERS = {
  STUDENT: {
    email: 'student@petra.edu',
    password: 'Student@123',
  },
  PARENT: {
    email: 'parent@petra.edu',
    password: 'Parent@123',
  },
  TEACHER: {
    email: 'teacher@petra.edu',
    password: 'Teacher@123',
  },
  ADMIN: {
    email: 'admin@petra.edu',
    password: 'Admin@123',
  },
}

// Date Formats
export const DATE_FORMATS = {
  SHORT_DATE: 'MMM dd, yyyy',
  LONG_DATE: 'MMMM dd, yyyy',
  SHORT_TIME: 'HH:mm',
  LONG_TIME: 'HH:mm:ss',
  ISO: "yyyy-MM-dd'T'HH:mm:ss.SSSxxx",
} as const

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZES: [5, 10, 25, 50, 100],
} as const

// Validation
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_NAME_LENGTH: 100,
  MAX_EMAIL_LENGTH: 254,
  MAX_PHONE_LENGTH: 20,
  FILE_MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_FILE_TYPES: ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'jpg', 'jpeg', 'png'],
} as const

// Cache Keys
export const CACHE_KEYS = {
  // User
  CURRENT_USER: 'currentUser',
  USER_PROFILE: 'userProfile',

  // Dashboard
  STUDENT_DASHBOARD: 'studentDashboard',
  PARENT_DASHBOARD: 'parentDashboard',
  TEACHER_DASHBOARD: 'teacherDashboard',
  ADMIN_DASHBOARD: 'adminDashboard',

  // Data
  ASSIGNMENTS: 'assignments',
  ANNOUNCEMENTS: 'announcements',
  EVENTS: 'events',
  TIMETABLE: 'timetable',
  RESULTS: 'results',
  ATTENDANCE: 'attendance',

  // Chat
  CHAT_SESSIONS: 'chatSessions',
  CHAT_HISTORY: 'chatHistory',
} as const

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'Unauthorized. Please login again.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'Resource not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UPLOAD_ERROR: 'File upload failed. Please try again.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
} as const

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Logged in successfully.',
  LOGOUT_SUCCESS: 'Logged out successfully.',
  REGISTRATION_SUCCESS: 'Registration successful. Please check your email.',
  PASSWORD_RESET_SENT: 'Password reset link sent to your email.',
  PASSWORD_RESET_SUCCESS: 'Password reset successful. Please login.',
  PROFILE_UPDATED: 'Profile updated successfully.',
  SETTINGS_SAVED: 'Settings saved successfully.',
  ANNOUNCEMENT_CREATED: 'Announcement created successfully.',
  ASSIGNMENT_SUBMITTED: 'Assignment submitted successfully.',
} as const

// Toast Durations
export const TOAST_DURATION = {
  SHORT: 2000,
  MEDIUM: 3000,
  LONG: 5000,
} as const

// Animation Durations
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const
