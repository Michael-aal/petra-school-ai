# Petra School AI - Enterprise SaaS Platform

A production-grade, enterprise-level school management and AI assistant platform built with modern technologies and senior-level engineering practices.

## 🏗️ Architecture Overview

```
src/
├── assets/              # Images, icons, fonts
├── components/          # Reusable UI components
│   ├── common/         # Shared components (Loading, ProtectedRoute, etc.)
│   ├── layout/         # Layout components (Header, Sidebar, Footer)
│   ├── chatbot/        # Chat-specific components
│   ├── dashboard/      # Dashboard-specific components
│   ├── forms/          # Form components
│   └── ui/             # Base UI components
├── pages/              # Page components
│   ├── auth/           # Authentication pages (Login, Register, Reset)
│   ├── dashboard/      # Role-specific dashboards
│   └── user/           # User profile and settings
├── routes/             # Route configuration and protection
├── services/           # API service layer
├── hooks/              # Custom React hooks
├── context/            # React context (Auth, Theme)
├── store/              # Global state management
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── lib/                # Library wrappers
├── constants/          # Application constants
├── styles/             # Global CSS/Tailwind
├── layouts/            # Layout wrappers
└── main.tsx            # Application entry point
```

## 🚀 Tech Stack

### Frontend
- **React 19** - Latest React with concurrent features
- **TypeScript** - Strict type safety across codebase
- **Vite** - Fast build tool with HMR
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/UI** - Enterprise-ready component library
- **Framer Motion** - Smooth animations

### State Management & Data Fetching
- **React Query (TanStack Query)** - Server state management
- **Context API** - Client state management
- **React Hook Form** - Efficient form handling
- **Zod** - TypeScript-first schema validation

### Icons & Utilities
- **Lucide React** - Beautiful icon library
- **Axios** - HTTP client with interceptors
- **React Router** - Client-side routing
- **React Hot Toast** - Toast notifications

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔑 Key Features

### Authentication & Authorization
- Multi-role login system (Student, Parent, Teacher, Admin)
- JWT-based authentication
- Protected routes with role-based access control
- Automatic token refresh
- Secure password reset flow

### Role-Based Dashboards
- **Student**: View assignments, attendance, grades, events
- **Parent**: Monitor children's progress, fees, notices
- **Teacher**: Manage classes, students, assignments, attendance
- **Admin**: System analytics, user management, settings

### Core Modules
- **AI Chatbot**: Smart assistant for school-related queries
- **Assignments**: Track and manage assignments
- **Announcements**: School news and updates
- **Events**: School calendar and events
- **User Profile**: Personal information and preferences
- **Settings**: Account and notification settings

## 🏛️ Code Quality & Architecture

### SOLID Principles
- **Single Responsibility**: Each component/hook has one purpose
- **Open/Closed**: Components extensible without modification
- **Liskov Substitution**: Proper inheritance and abstraction
- **Interface Segregation**: Focused, minimal interfaces
- **Dependency Inversion**: Depend on abstractions, not implementations

### Enterprise Patterns
- **API Layer**: Centralized axios client with interceptors
- **Error Boundaries**: Graceful error handling
- **Loading States**: Skeleton loaders and spinners
- **Empty States**: User-friendly empty views
- **Type Safety**: Strict TypeScript with no implicit any
- **Component Composition**: Reusable, composable components

### Code Organization
```typescript
// Good: Clear exports and organization
export function useAuth(): AuthContextType {
  // Implementation
}

export const login = async (credentials: LoginCredentials): Promise<void> => {
  // Implementation
}

// Type definitions are separate and comprehensive
interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => Promise<void>
}
```

## 🔐 Authentication Flow

### Login Process
1. User selects role and enters credentials
2. API validates credentials
3. Server returns JWT token
4. Token stored in localStorage
5. User redirected to role-specific dashboard
6. AuthContext manages user state

### Protected Routes
```typescript
<ProtectedRoute requiredRole="STUDENT">
  <StudentDashboard />
</ProtectedRoute>
```

### Token Refresh
- Automatic token refresh on 401 response
- Retry failed requests with new token
- Prevents infinite loops with `_retry` flag

## 📝 Configuration

### Brand Colors
```typescript
Primary Blue: #2563EB
Secondary Red: #DC2626
Background: #FFFFFF
Dark: #0F172A
Accent: #F8FAFC
```

### API Endpoints
All endpoints are defined in `src/services/api.ts`:

```typescript
// Authentication
POST /api/auth/login
POST /api/auth/register
POST /api/auth/logout
POST /api/auth/forgot-password
POST /api/auth/reset-password

// User Management
GET /api/users/me
PUT /api/users/me
GET /api/users/:id
GET /api/users

// Dashboard
GET /api/dashboard/student
GET /api/dashboard/teacher
GET /api/dashboard/parent
GET /api/dashboard/admin
```

## 🧪 Demo Credentials

```
Student:
Email: student@school.com
Password: student123!

Parent:
Email: parent@school.com
Password: parent123!

Teacher:
Email: teacher@school.com
Password: teacher123!

Admin:
Email: admin@school.com
Password: admin123!
```

## 📚 Component Usage Examples

### Using Auth Context
```typescript
import { useAuth } from '@/context/AuthContext'

export default function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth()

  return (
    <div>
      {isAuthenticated && <p>Welcome, {user?.name}</p>}
      <button onClick={logout}>Logout</button>
    </div>
  )
}
```

### Using Custom Hooks
```typescript
import { useAsync, useFormState, useLocalStorage } from '@/hooks'

export default function MyForm() {
  const { data, isLoading, error } = useAsync(() => fetchData(), [])
  const { values, handleChange } = useFormState({ name: '', email: '' })
  const [stored, setSaved] = useLocalStorage('key', 'default')

  return (
    <form>
      {/* Form fields */}
    </form>
  )
}
```

### Using API Service
```typescript
import { dashboardAPI } from '@/services/api'

export default function Dashboard() {
  const { data, isLoading } = useQuery(
    ['dashboard'],
    () => dashboardAPI.getStudentDashboard()
  )

  return <div>{/* Display data */}</div>
}
```

## 🎨 Tailwind CSS & Styling

### Custom Classes
```css
.card-base       /* Styled card with shadow */
.card-hover      /* Card with hover effects */
.btn-primary     /* Primary button style */
.btn-outline     /* Outline button style */
.heading-1       /* Large heading (4xl) */
.gradient-primary /* Blue gradient */
.glass           /* Glassmorphism effect */
.skeleton        /* Loading skeleton */
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

Output is in the `dist/` directory.

### Environment Variables
```env
VITE_API_BASE_URL=https://api.school.com
VITE_ENABLE_MOCK_API=false
```

## 📱 Responsive Design

Built with mobile-first approach:
- Mobile: 320px and up
- Tablet: 768px and up (sm)
- Desktop: 1024px and up (lg)
- Large Desktop: 1280px and up (xl)

## 🔄 API Integration

### Request Interceptor
- Automatically adds auth token to headers
- Adds request ID for tracking

### Response Interceptor
- Handles 401 with automatic token refresh
- Handles 403 with permission errors
- Handles 5xx with error messages
- Implements retry logic

### Error Handling
```typescript
try {
  await authAPI.login(email, password, role)
} catch (error) {
  if (error.status === 401) {
    // Handle unauthorized
  } else if (error.status === 403) {
    // Handle forbidden
  } else {
    // Handle other errors
  }
}
```

## 📊 Performance Optimizations

- **Code Splitting**: Lazy-loaded pages
- **React Query**: Caching and deduplication
- **Memoization**: useMemo and useCallback usage
- **Image Optimization**: Lazy loading
- **Tree Shaking**: Unused code removed in build

## ♿ Accessibility

- WCAG 2.1 AA compliance
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run e2e tests
npm run test:e2e
```

## 📖 Development Guidelines

### Naming Conventions
```typescript
// Components: PascalCase
export function StudentDashboard() {}

// Functions: camelCase
const handleSubmit = () => {}

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.school.com'

// Types: PascalCase with descriptive names
type UserRole = 'STUDENT' | 'PARENT' | 'TEACHER' | 'ADMIN'
interface AuthContextType extends AuthState {}
```

### File Organization
- One component/type per file (with related exports)
- Index files for barrel exports
- Group related functionality
- Keep files under 300 lines

### Commit Messages
```
feat: Add student dashboard
fix: Correct token refresh logic
refactor: Simplify auth context
docs: Update README
test: Add login tests
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in vite.config.ts or use:
npm run dev -- --port 3001
```

### Clear Cache
```bash
# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Reset Database
Mock API stores data in localStorage. Clear with:
```javascript
localStorage.clear()
```

## 📞 Support

For issues, questions, or contributions:
1. Check existing issues in GitHub
2. Create detailed bug reports
3. Submit pull requests with tests

## 📄 License

This project is proprietary software. All rights reserved.

---

**Built with ❤️ for enterprise education technology**
