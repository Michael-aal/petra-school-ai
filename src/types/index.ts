// User Types
export enum UserRole {
  STUDENT = 'STUDENT',
  PARENT = 'PARENT',
  TEACHER = 'TEACHER',
  ADMIN = 'ADMIN',
}

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

export interface LoginCredentials {
  email: string
  password: string
  role: UserRole
}

export interface RegisterData extends LoginCredentials {
  name: string
  confirmPassword: string
}

export interface PasswordResetRequest {
  email: string
}

export interface PasswordReset {
  token: string
  password: string
  confirmPassword: string
}

// Chat Types
export interface ChatMessage {
  id: string
  content: string
  sender: 'user' | 'assistant'
  timestamp: Date
  metadata?: Record<string, any>
}

export interface ChatSession {
  id: string
  title: string
  messages: ChatMessage[]
  createdAt: Date
  updatedAt: Date
  userId: string
}

export interface ChatResponse {
  message: string
  sources?: string[]
  confidence?: number
}

// Dashboard Types
export interface StudentDashboardData {
  timetable: Class[]
  assignments: Assignment[]
  attendance: AttendanceRecord
  results: ExamResult[]
  announcements: Announcement[]
  upcomingEvents: Event[]
}

export interface ParentDashboardData {
  childPerformance: PerformanceMetrics
  attendance: AttendanceRecord
  feeStatus: FeeStatus
  schoolNotices: Announcement[]
  upcomingEvents: Event[]
}

export interface TeacherDashboardData {
  classes: Class[]
  students: StudentRecord[]
  attendanceManagement: AttendanceSession[]
  assignments: Assignment[]
  announcements: Announcement[]
}

export interface AdminDashboardData {
  analytics: AnalyticsData
  users: User[]
  announcements: Announcement[]
  events: Event[]
  systemSettings: SystemSettings
}

// Academic Types
export interface Class {
  id: string
  name: string
  subject: string
  teacher: User
  schedule: DaySchedule[]
  room: string
  capacity: number
  enrolledStudents: number
}

export interface DaySchedule {
  day: string // Monday, Tuesday, etc.
  startTime: string // HH:mm
  endTime: string // HH:mm
  room: string
}

export interface Assignment {
  id: string
  title: string
  description: string
  class: Class
  dueDate: Date
  maxScore: number
  submissionType: 'text' | 'file' | 'both'
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
}

export interface StudentAssignment {
  id: string
  assignmentId: string
  studentId: string
  submittedAt?: Date
  score?: number
  feedback?: string
  status: 'pending' | 'submitted' | 'graded'
}

export interface AttendanceRecord {
  totalDays: number
  presentDays: number
  absentDays: number
  leaveDays: number
  percentage: number
  lastUpdated: Date
}

export interface AttendanceSession {
  id: string
  classId: string
  date: Date
  attendanceData: AttendanceEntry[]
}

export interface AttendanceEntry {
  studentId: string
  status: 'present' | 'absent' | 'leave'
  remarks?: string
}

export interface ExamResult {
  id: string
  examName: string
  subject: string
  scoreObtained: number
  maxScore: number
  percentage: number
  grade: string
  date: Date
}

export interface PerformanceMetrics {
  gpa: number
  averageScore: number
  subjectPerformance: SubjectPerformance[]
  trends: PerformanceTrend[]
}

export interface SubjectPerformance {
  subject: string
  averageScore: number
  trend: 'improving' | 'stable' | 'declining'
}

export interface PerformanceTrend {
  period: string
  score: number
}

// Fee Management
export interface FeeStatus {
  totalFees: number
  paidAmount: number
  pendingAmount: number
  lastPaymentDate?: Date
  dueDate: Date
  paymentStatus: 'paid' | 'partial' | 'pending' | 'overdue'
}

// School Management Types
export interface Announcement {
  id: string
  title: string
  content: string
  category: 'academic' | 'event' | 'notice' | 'holiday'
  author: User
  priority: 'low' | 'medium' | 'high'
  createdAt: Date
  updatedAt: Date
  attachments?: Attachment[]
  targetRoles: UserRole[]
}

export interface Attachment {
  id: string
  name: string
  type: string
  url: string
  size: number
}

export interface Event {
  id: string
  title: string
  description: string
  type: 'exam' | 'holiday' | 'event' | 'meeting'
  startDate: Date
  endDate: Date
  location?: string
  color?: string
  createdBy: User
}

export interface StudentRecord {
  id: string
  user: User
  rollNumber: string
  section: string
  class: Class
  joiningDate: Date
  parentContact: string
  address: string
}

// Knowledge Base Types
export interface KnowledgeBaseDocument {
  id: string
  title: string
  type: 'handbook' | 'schedule' | 'circular' | 'curriculum' | 'policy'
  content: string
  fileUrl?: string
  uploadedBy: User
  uploadedAt: Date
  updatedAt: Date
  isPublished: boolean
}

export interface FAQ {
  id: string
  question: string
  answer: string
  category: string
  views: number
  helpful: number
  notHelpful: number
  createdAt: Date
  updatedAt: Date
}

// Analytics Types
export interface AnalyticsData {
  totalUsers: number
  activeUsers: number
  totalStudents: number
  totalTeachers: number
  totalParents: number
  averageEngagement: number
  chatSessionsToday: number
  systemHealth: SystemHealth
}

export interface SystemHealth {
  uptime: number
  apiLatency: number
  databaseStatus: 'healthy' | 'warning' | 'critical'
  storageUsed: number
}

// Settings Types
export interface SystemSettings {
  schoolName: string
  schoolLogo?: string
  academicYear: string
  semesterDates: {
    start: Date
    end: Date
  }
  holidays: Holiday[]
  examDates: ExamDate[]
  notificationSettings: NotificationSettings
  maintenanceMode: boolean
}

export interface Holiday {
  id: string
  name: string
  startDate: Date
  endDate: Date
  description?: string
}

export interface ExamDate {
  id: string
  examName: string
  subject: string
  startDate: Date
  endDate: Date
  duration: number // in minutes
}

export interface NotificationSettings {
  emailNotifications: boolean
  smsNotifications: boolean
  pushNotifications: boolean
  announcementNotifications: boolean
  examNotifications: boolean
  attendanceNotifications: boolean
}

export interface UserProfile {
  user: User
  bio?: string
  phone?: string
  address?: string
  city?: string
  state?: string
  country?: string
  pinCode?: string
  preferences: UserPreferences
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  language: string
  timezone: string
  emailNotifications: boolean
  pushNotifications: boolean
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
  timestamp?: Date
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// Form Types
export interface FormState {
  isSubmitting: boolean
  isValid: boolean
  errors: Record<string, string>
  touched: Record<string, boolean>
}
