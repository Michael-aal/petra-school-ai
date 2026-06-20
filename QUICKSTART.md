# Quick Start Guide - Petra School AI

## 🚀 Get Running in 3 Minutes

### Step 1: Navigate to Project
```bash
cd "c:\Users\austi\Videos\petra bot\petra-school-ai"
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages including:
- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Query
- React Router
- Framer Motion
- And more...

### Step 3: Start Development Server
```bash
npm run dev
```

The application will start on `http://localhost:3000`

---

## 🔑 Login with Demo Accounts

Select any role and use these credentials:

### 👤 Student
- **Email**: student@school.com
- **Password**: student123!

### 👨‍👩‍👧 Parent
- **Email**: parent@school.com
- **Password**: parent123!

### 👨‍🏫 Teacher
- **Email**: teacher@school.com
- **Password**: teacher123!

### 🔧 Admin
- **Email**: admin@school.com
- **Password**: admin123!

---

## 🎯 Explore the App

### Student Dashboard
- View attendance record
- Check assignment progress
- See grades and class rank
- Browse upcoming events

### Parent Dashboard
- Monitor children's progress
- View attendance records
- Check fee status
- Read school notices

### Teacher Dashboard
- Manage classes
- View student records
- Track attendance
- Grade assignments

### Admin Dashboard
- System analytics
- User management
- Knowledge base
- Settings

### AI Chatbot
- Ask school-related questions
- Real-time responses
- History tracking

### Other Features
- View Assignments
- Read Announcements
- Browse Events
- User Profile
- Settings

---

## 📁 Project Structure

```
src/
├── pages/              # Page components (Login, Dashboard, Chat, etc.)
├── components/         # Reusable UI components
├── services/           # API client and endpoints
├── hooks/              # Custom React hooks
├── context/            # Auth state management
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── constants/          # App configuration
└── styles/             # Global CSS and Tailwind
```

---

## 🔧 Common Tasks

### Add a New Page
1. Create file in `src/pages/YourPage.tsx`
2. Add route in `src/routes/index.tsx`
3. Create component with proper TypeScript types

### Create a New Component
1. Create file in `src/components/ComponentName.tsx`
2. Use proper prop typing
3. Export as default or named export
4. Use in pages as needed

### Add API Endpoint
1. Open `src/services/api.ts`
2. Add new function to appropriate section
3. Use proper TypeScript return types
4. Handle errors appropriately

### Use Auth in Component
```typescript
import { useAuth } from '@/context/AuthContext'

export default function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth()
  
  return (
    <div>
      {isAuthenticated && <p>Hello {user?.name}</p>}
    </div>
  )
}
```

### Fetch Data with React Query
```typescript
import { useQuery } from '@tanstack/react-query'
import { dashboardAPI } from '@/services/api'

export default function MyPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => dashboardAPI.getStudentDashboard()
  })

  if (isLoading) return <Loading />
  if (error) return <Error message={error.message} />
  
  return <div>{/* Display data */}</div>
}
```

---

## 🎨 Styling with Tailwind

### Common Classes
```html
<!-- Spacing -->
<div class="p-4 m-2">Padded and margined</div>

<!-- Colors -->
<div class="bg-primary text-white">Primary blue</div>
<div class="bg-secondary text-white">Secondary red</div>

<!-- Responsive -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">Responsive grid</div>

<!-- Custom Classes -->
<div class="card-base">Styled card</div>
<button class="btn-primary">Primary button</button>
<h1 class="heading-1">Large heading</h1>
```

---

## 🧪 Testing with Demo Data

The app uses mock API responses. All data is reset when you:
- Clear browser localStorage
- Close and reopen dev tools
- Hard refresh (Ctrl+Shift+R)

---

## 📚 File Guide

### Must-Know Files

**src/App.tsx**
- Main app component
- Wraps everything with providers (Query, Auth)
- Sets up Toaster notifications

**src/routes/index.tsx**
- All routes defined here
- Protected route wrapper
- Lazy loading configuration

**src/context/AuthContext.tsx**
- Login, register, logout logic
- Token management
- User state persistence

**src/services/api.ts**
- All API endpoints
- axios client configuration
- Interceptors and error handling

**src/types/index.ts**
- All TypeScript type definitions
- User, Chat, Assignment types
- Response types

---

## ⚡ Performance Tips

1. **Use React Query** - For server state caching
2. **Lazy Load Pages** - Already configured in routes
3. **Memoize Components** - Use React.memo for heavy components
4. **Debounce Search** - Use debounce utility for search inputs
5. **Progressive Images** - Lazy load images below fold

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- --port 3001
```

### Import Errors
Make sure you're using `@/` path aliases:
```typescript
// ✅ Good
import { useAuth } from '@/context/AuthContext'

// ❌ Bad
import { useAuth } from '../../../context/AuthContext'
```

### TypeScript Errors
Run TypeScript check:
```bash
npx tsc --noEmit
```

### Clear Browser Cache
```javascript
// In browser console
localStorage.clear()
sessionStorage.clear()
location.reload()
```

---

## 📱 Mobile Testing

Open in mobile view:
1. Press F12 (DevTools)
2. Press Ctrl+Shift+M (Mobile view)
3. Test responsive design

All components are mobile-first responsive.

---

## 🔐 Authentication Tips

- Tokens are stored in localStorage
- Valid for session duration
- Auto-refresh happens on 401
- Logout clears all storage

Demo tokens never expire (mock API).

---

## 🎓 Next Steps

1. **Review** - Explore the codebase structure
2. **Customize** - Update brand colors in tailwind.config.ts
3. **Extend** - Add new features and pages
4. **Backend** - Connect real API endpoints
5. **Deploy** - Build and deploy to production

---

## 💡 Pro Tips

- Use TypeScript strict mode - catch errors early
- Keep components small - easier to test and maintain
- Organize by feature - not by file type
- Reuse custom hooks - avoid duplicate logic
- Document complex logic - comments help future you

---

## 📖 Additional Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [React Query Docs](https://tanstack.com/query)
- [React Router Docs](https://reactrouter.com)

---

## ✅ Checklist for First Run

- [ ] npm install completed
- [ ] npm run dev started
- [ ] App loads on localhost:3000
- [ ] Login page displays
- [ ] Demo credentials work
- [ ] Student dashboard loads
- [ ] Chat page responds to input
- [ ] Admin panel shows analytics

---

**You're all set! Happy coding! 🚀**
