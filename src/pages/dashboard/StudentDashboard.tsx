/**
 * Student Dashboard
 * ChatGPT-style AI-first student workspace
 */

import { useMemo, useState } from 'react'
import {
  Bell,
  BookOpen,
  Bot,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileText,
  GraduationCap,
  Home,
  Image,
  LogOut,
  Menu,
  Mic,
  Moon,
  Paperclip,
  Search,
  Send,
  Settings,
  Shield,
  Sparkles,
  Target,
  User,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

type DashboardSection =
  | 'home'
  | 'aiTutor'
  | 'subjects'
  | 'assignments'
  | 'results'
  | 'attendance'
  | 'studyPlan'
  | 'notifications'
  | 'profile'
  | 'settings'

interface NavItem {
  id: DashboardSection
  label: string
  icon: LucideIcon
  children: string[]
}

interface ChatMessage {
  id: string
  text: string
  sender: 'student' | 'ai'
}

const navItems: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    icon: Home,
    children: ['Welcome Section', 'AI Search Bar', 'Quick Stats', 'Recent AI Chats', 'Upcoming Assignments', 'Study Recommendations'],
  },
  {
    id: 'aiTutor',
    label: 'AI Tutor',
    icon: Bot,
    children: ['Chat Interface', 'Voice Chat', 'Image Upload', 'File Upload', 'Chat History', 'Saved Conversations', 'AI Suggestions'],
  },
  {
    id: 'subjects',
    label: 'Subjects',
    icon: BookOpen,
    children: ['Mathematics', 'English', 'Biology', 'Chemistry', 'Physics', 'Other Subjects'],
  },
  {
    id: 'assignments',
    label: 'Assignments',
    icon: ClipboardList,
    children: ['Pending', 'Submitted', 'Graded', 'AI Assignment Help'],
  },
  {
    id: 'results',
    label: 'Results',
    icon: GraduationCap,
    children: ['Current Term', 'Previous Terms', 'Performance Analytics', 'AI Performance Review'],
  },
  {
    id: 'attendance',
    label: 'Attendance',
    icon: CalendarDays,
    children: ['Attendance Record', 'Monthly Report', 'AI Attendance Insight'],
  },
  {
    id: 'studyPlan',
    label: 'Study Plan',
    icon: Target,
    children: ['Goals', 'Timetable', 'Revision Planner', 'AI Generated Plan'],
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: Bell,
    children: ['School Announcements', 'Assignment Alerts', 'Fee Notifications', 'AI Recommendations'],
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: User,
    children: ['Personal Information', 'Academic Profile', 'Learning Preferences', 'Account Settings'],
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    children: ['Theme', 'Notifications', 'Security', 'AI Preferences'],
  },
]

const quickStats = [
  { label: 'Attendance', value: '92%', detail: '14-day streak', tone: 'text-primary-light' },
  { label: 'Assignments', value: '3', detail: 'Pending today', tone: 'text-secondary-light' },
  { label: 'Average', value: 'A-', detail: 'Current term', tone: 'text-primary-light' },
  { label: 'Study Time', value: '18h', detail: 'This week', tone: 'text-secondary-light' },
]

const assignments = [
  { title: 'Mathematics Problem Set', subject: 'Mathematics', status: 'Pending', due: 'Tomorrow' },
  { title: 'Biology Lab Report', subject: 'Biology', status: 'Pending', due: 'Friday' },
  { title: 'English Essay Draft', subject: 'English', status: 'Submitted', due: 'Reviewed soon' },
]

const subjects = ['Mathematics', 'English', 'Biology', 'Chemistry', 'Physics', 'Other Subjects']

const recommendations = [
  'Revise quadratic equations before your next Mathematics assignment.',
  'Spend 20 minutes reviewing Chemistry bonding diagrams.',
  'Ask the AI Tutor to turn your Biology notes into flashcards.',
]

export default function StudentDashboard() {
  const { user, logout } = useAuth()
  const [activeSection, setActiveSection] = useState<DashboardSection>('home')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [chatInput, setChatInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: 'Welcome back. What should we study, solve, summarize, or plan today?',
      sender: 'ai',
    },
  ])

  const activeNav = useMemo(
    () => navItems.find((item) => item.id === activeSection) ?? navItems[0],
    [activeSection]
  )

  const sendMessage = () => {
    if (!chatInput.trim()) return

    const prompt = chatInput.trim()
    setMessages((current) => [
      ...current,
      { id: String(current.length + 1), text: prompt, sender: 'student' },
      {
        id: String(current.length + 2),
        text: `I can help with "${prompt}". Try asking for a step-by-step answer, a quiz, a summary, or a study plan.`,
        sender: 'ai',
      },
    ])
    setChatInput('')
  }

  const selectSection = (section: DashboardSection) => {
    setActiveSection(section)
    setIsSidebarOpen(false)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-80 border-r border-border bg-card/95 backdrop-blur-xl transition-transform duration-200 lg:static lg:translate-x-0 ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-border px-4 py-4">
              <div>
                <p className="text-sm text-muted">Petra School AI</p>
                <h1 className="text-xl font-bold text-gradient">Student Console</h1>
              </div>
              <button className="btn-ghost p-2 lg:hidden" onClick={() => setIsSidebarOpen(false)} aria-label="Close menu">
                <X size={18} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3">
              <div className="mb-3 rounded-lg border border-primary/20 bg-primary/10 p-3">
                <p className="text-xs uppercase text-muted">Signed in as</p>
                <p className="truncate font-semibold">{user?.name ?? 'Student User'}</p>
              </div>

              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const isActive = item.id === activeSection

                  return (
                    <button
                      key={item.id}
                      onClick={() => selectSection(item.id)}
                      className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                        isActive
                          ? 'bg-primary text-white shadow-glass'
                          : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                      }`}
                    >
                      <Icon size={18} />
                      <span className="flex-1">{item.label}</span>
                      <ChevronRight size={16} className={isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
                    </button>
                  )
                })}
              </div>
            </nav>

            <div className="border-t border-border p-3">
              <button className="btn-secondary mb-2 w-full gap-2">
                <Sparkles size={18} />
                New AI Session
              </button>
              <button className="btn-outline w-full gap-2 border-secondary text-secondary-light hover:bg-secondary hover:text-white" onClick={logout}>
                <LogOut size={18} />
                Log Out
              </button>
            </div>
          </div>
        </aside>

        {isSidebarOpen && (
          <button
            className="fixed inset-0 z-30 bg-black/60 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close sidebar overlay"
          />
        )}

        <main className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-border bg-background/85 px-4 py-3 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center gap-3">
              <button className="btn-ghost p-2 lg:hidden" onClick={() => setIsSidebarOpen(true)} aria-label="Open menu">
                <Menu size={20} />
              </button>
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase text-muted">Student Dashboard</p>
                <h2 className="truncate text-xl font-bold">{activeNav.label}</h2>
              </div>
              <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm text-muted sm:flex">
                <Sparkles size={16} className="text-primary-light" />
                AI ready
              </div>
            </div>
          </header>

          <section className="flex-1 overflow-y-auto px-4 py-6">
            <div className="mx-auto max-w-6xl space-y-6">
              <div className="rounded-lg border border-primary/25 bg-card/70 p-4 shadow-soft backdrop-blur">
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm text-muted">Welcome back, {user?.name ?? 'Student'}</p>
                    <h3 className="text-3xl font-bold">What do you want to learn today?</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button className="btn-outline gap-2">
                      <Mic size={18} />
                      Voice
                    </button>
                    <button className="btn-outline gap-2">
                      <Image size={18} />
                      Image
                    </button>
                    <button className="btn-outline gap-2">
                      <Paperclip size={18} />
                      File
                    </button>
                  </div>
                </div>

                <div className="flex gap-2 rounded-lg border border-border bg-background/70 p-2">
                  <Search size={22} className="ml-2 mt-3 shrink-0 text-primary-light" />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Ask Petra AI about homework, results, attendance, subjects, or revision..."
                    className="min-h-12 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-muted-foreground"
                  />
                  <button className="btn-primary px-4">
                    Search
                  </button>
                </div>
              </div>

              {activeSection === 'home' && <HomePanel />}
              {activeSection === 'aiTutor' && (
                <AITutorPanel
                  messages={messages}
                  chatInput={chatInput}
                  setChatInput={setChatInput}
                  sendMessage={sendMessage}
                />
              )}
              {activeSection === 'subjects' && <SubjectsPanel />}
              {activeSection === 'assignments' && <AssignmentsPanel />}
              {activeSection === 'results' && <ResultsPanel />}
              {activeSection === 'attendance' && <AttendancePanel />}
              {activeSection === 'studyPlan' && <StudyPlanPanel />}
              {activeSection === 'notifications' && <NotificationsPanel />}
              {activeSection === 'profile' && <ProfilePanel />}
              {activeSection === 'settings' && <SettingsPanel />}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

function HomePanel() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {quickStats.map((stat) => (
          <div key={stat.label} className="card-base">
            <p className="text-sm text-muted">{stat.label}</p>
            <div className={`mt-2 text-3xl font-bold ${stat.tone}`}>{stat.value}</div>
            <p className="mt-1 text-sm text-muted">{stat.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="card-base xl:col-span-2">
          <h3 className="heading-3 mb-4">Recent AI Chats</h3>
          <div className="space-y-3">
            {['Explain photosynthesis simply', 'Solve simultaneous equations', 'Plan my exam revision'].map((chat) => (
              <button key={chat} className="flex w-full items-center justify-between rounded-lg border border-border bg-background/50 p-3 text-left hover:border-primary">
                <span>{chat}</span>
                <ChevronRight size={18} className="text-primary-light" />
              </button>
            ))}
          </div>
        </div>

        <div className="card-base">
          <h3 className="heading-3 mb-4">Study Recommendations</h3>
          <div className="space-y-3">
            {recommendations.map((item) => (
              <div key={item} className="flex gap-3 rounded-lg bg-accent p-3">
                <Sparkles size={18} className="mt-0.5 shrink-0 text-secondary-light" />
                <p className="text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card-base">
        <h3 className="heading-3 mb-4">Upcoming Assignments</h3>
        <AssignmentRows />
      </div>
    </div>
  )
}

function AITutorPanel({
  messages,
  chatInput,
  setChatInput,
  sendMessage,
}: {
  messages: ChatMessage[]
  chatInput: string
  setChatInput: (value: string) => void
  sendMessage: () => void
}) {
  return (
    <div className="grid min-h-[620px] grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
      <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-card/80 shadow-soft">
        <div className="border-b border-border p-4">
          <h3 className="heading-3">AI Tutor</h3>
          <p className="text-sm text-muted">Chat, voice, image, and file help in one learning space.</p>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === 'student' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-2xl rounded-lg p-4 ${
                  message.sender === 'student'
                    ? 'bg-primary text-white'
                    : 'border border-border bg-background/80 text-foreground'
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border bg-background/70 p-4">
          <div className="flex flex-wrap gap-2 pb-3">
            <button className="btn-ghost gap-2">
              <Mic size={18} />
              Voice Chat
            </button>
            <button className="btn-ghost gap-2">
              <Image size={18} />
              Image Upload
            </button>
            <button className="btn-ghost gap-2">
              <Paperclip size={18} />
              File Upload
            </button>
          </div>
          <div className="flex gap-2">
            <input
              value={chatInput}
              onChange={(event) => setChatInput(event.target.value)}
              onKeyDown={(event) => event.key === 'Enter' && sendMessage()}
              placeholder="Message Petra AI..."
              className="min-h-12 flex-1 rounded-lg border border-border px-4 input-focus"
            />
            <button className="btn-primary px-4" onClick={sendMessage} aria-label="Send message">
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <MiniPanel title="Chat History" items={['Today: Algebra practice', 'Yesterday: Essay outline', 'Monday: Physics formula review']} />
        <MiniPanel title="Saved Conversations" items={['WAEC revision plan', 'Biology flashcards', 'English vocabulary']} />
        <MiniPanel title="AI Suggestions" items={['Generate quiz', 'Explain with examples', 'Make a timetable']} />
      </div>
    </div>
  )
}

function SubjectsPanel() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {subjects.map((subject, index) => (
        <div key={subject} className="card-hover">
          <div className="mb-5 flex items-center justify-between">
            <BookOpen className={index % 2 === 0 ? 'text-primary-light' : 'text-secondary-light'} />
            <span className="badge-primary">{index + 2} tasks</span>
          </div>
          <h3 className="heading-3">{subject}</h3>
          <p className="mt-2 text-sm text-muted">Lessons, notes, quizzes, and AI topic support.</p>
        </div>
      ))}
    </div>
  )
}

function AssignmentsPanel() {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
      <div className="card-base">
        <h3 className="heading-3 mb-4">Assignments</h3>
        <AssignmentRows />
      </div>
      <div className="card-base">
        <h3 className="heading-3 mb-4">AI Assignment Help</h3>
        <p className="text-sm text-muted">Paste a question, upload a worksheet, or ask for a rubric-based review.</p>
        <button className="btn-secondary mt-5 w-full gap-2">
          <Sparkles size={18} />
          Start Help Session
        </button>
      </div>
    </div>
  )
}

function ResultsPanel() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {['Current Term', 'Previous Terms', 'Performance Analytics'].map((title, index) => (
        <div key={title} className="card-base">
          <h3 className="heading-4 mb-3">{title}</h3>
          <div className={index === 1 ? 'text-3xl font-bold text-secondary-light' : 'text-3xl font-bold text-primary-light'}>
            {index === 0 ? 'A-' : index === 1 ? 'B+' : '+12%'}
          </div>
          <p className="mt-2 text-sm text-muted">AI review available for weak topics and next steps.</p>
        </div>
      ))}
      <div className="card-base lg:col-span-3">
        <h3 className="heading-3 mb-3">AI Performance Review</h3>
        <p className="text-muted">Your strongest area is English comprehension. Mathematics accuracy improves when you show working steps.</p>
      </div>
    </div>
  )
}

function AttendancePanel() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <MetricCard title="Attendance Record" value="92%" detail="Present this term" />
      <MetricCard title="Monthly Report" value="18/20" detail="School days attended" tone="red" />
      <MetricCard title="AI Attendance Insight" value="Stable" detail="No risk detected" />
    </div>
  )
}

function StudyPlanPanel() {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      {['Goals', 'Timetable', 'Revision Planner', 'AI Generated Plan'].map((title) => (
        <div key={title} className="card-base">
          <h3 className="heading-3 mb-3">{title}</h3>
          <p className="text-sm text-muted">Build a focused schedule around assignments, tests, and your learning pace.</p>
          <div className="mt-4 h-2 rounded-full bg-accent">
            <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-primary to-secondary" />
          </div>
        </div>
      ))}
    </div>
  )
}

function NotificationsPanel() {
  return (
    <div className="space-y-4">
      {['School Announcements', 'Assignment Alerts', 'Fee Notifications', 'AI Recommendations'].map((title, index) => (
        <div key={title} className="card-base flex items-start gap-4">
          <Bell className={index % 2 === 0 ? 'text-primary-light' : 'text-secondary-light'} />
          <div>
            <h3 className="font-semibold">{title}</h3>
            <p className="text-sm text-muted">You have {index + 1} new update{index === 0 ? '' : 's'}.</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function ProfilePanel() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <MiniPanel title="Personal Information" items={['Name and contact details', 'Student ID', 'Class arm']} icon={User} />
      <MiniPanel title="Academic Profile" items={['Current class', 'Subjects', 'Performance trend']} icon={GraduationCap} />
      <MiniPanel title="Learning Preferences" items={['Best study time', 'Preferred explanation style', 'Weak topic alerts']} icon={Sparkles} />
      <MiniPanel title="Account Settings" items={['Password', 'Privacy', 'Linked devices']} icon={Shield} />
    </div>
  )
}

function SettingsPanel() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <MiniPanel title="Theme" items={['Futuristic dark active', 'Blue/red accent mode', 'Compact layout']} icon={Moon} />
      <MiniPanel title="Notifications" items={['Assignment alerts', 'School updates', 'AI reminders']} icon={Bell} />
      <MiniPanel title="Security" items={['Session control', 'Password update', 'Trusted devices']} icon={Shield} />
      <MiniPanel title="AI Preferences" items={['Answer style', 'Voice mode', 'Saved context']} icon={Bot} />
    </div>
  )
}

function AssignmentRows() {
  return (
    <div className="space-y-3">
      {assignments.map((assignment) => (
        <div key={assignment.title} className="flex flex-col gap-3 rounded-lg border border-border bg-background/50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="font-semibold">{assignment.title}</h4>
            <p className="text-sm text-muted">{assignment.subject} - Due {assignment.due}</p>
          </div>
          <span className={assignment.status === 'Pending' ? 'badge-secondary w-fit' : 'badge-primary w-fit'}>
            {assignment.status}
          </span>
        </div>
      ))}
    </div>
  )
}

function MetricCard({ title, value, detail, tone = 'blue' }: { title: string; value: string; detail: string; tone?: 'blue' | 'red' }) {
  return (
    <div className="card-base">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="heading-4">{title}</h3>
        <CheckCircle2 className={tone === 'blue' ? 'text-primary-light' : 'text-secondary-light'} />
      </div>
      <div className={tone === 'blue' ? 'text-3xl font-bold text-primary-light' : 'text-3xl font-bold text-secondary-light'}>{value}</div>
      <p className="mt-2 text-sm text-muted">{detail}</p>
    </div>
  )
}

function MiniPanel({ title, items, icon: Icon = FileText }: { title: string; items: string[]; icon?: LucideIcon }) {
  return (
    <div className="card-base">
      <div className="mb-4 flex items-center gap-3">
        <Icon size={20} className="text-primary-light" />
        <h3 className="heading-4">{title}</h3>
      </div>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item} className="rounded-lg border border-border bg-background/50 px-3 py-2 text-sm text-muted">
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
