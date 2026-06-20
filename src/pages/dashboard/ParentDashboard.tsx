/**
 * Parent Dashboard
 * AI-first parent portal with children, performance, fees, and alerts
 */

import { useMemo, useState } from 'react'
import {
  Bell,
  Bot,
  CalendarDays,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  FileText,
  Home,
  LogOut,
  Menu,
  MessageSquare,
  Send,
  Settings,
  User,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

type ParentSection =
  | 'dashboard'
  | 'assistant'
  | 'children'
  | 'performance'
  | 'attendance'
  | 'fees'
  | 'assignments'
  | 'reports'
  | 'notifications'
  | 'profile'
  | 'settings'

interface NavItem {
  id: ParentSection
  label: string
  icon: LucideIcon
  description: string
}

interface ChatMessage {
  id: string
  sender: 'parent' | 'ai'
  text: string
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, description: 'Overview and family snapshot' },
  { id: 'assistant', label: 'AI Assistant', icon: Bot, description: 'InsightParent chat' },
  { id: 'children', label: 'Children', icon: Users, description: 'Child profiles' },
  { id: 'performance', label: 'Performance', icon: BarChart3, description: 'Academic performance' },
  { id: 'attendance', label: 'Attendance', icon: CalendarDays, description: 'Attendance trends' },
  { id: 'fees', label: 'School Fees', icon: CreditCard, description: 'Payments and balances' },
  { id: 'assignments', label: 'Assignments', icon: MessageSquare, description: 'Pending and submitted work' },
  { id: 'reports', label: 'Reports', icon: FileText, description: 'Term reports and downloads' },
  { id: 'notifications', label: 'Notifications', icon: Bell, description: 'Alerts and recommendations' },
  { id: 'profile', label: 'Profile', icon: User, description: 'Parent account profile' },
  { id: 'settings', label: 'Settings', icon: Settings, description: 'Portal preferences' },
]

const childProfiles = [
  { name: 'Michael', className: 'Grade 10', average: '86%', attendance: '94%', status: 'Improving' },
  { name: 'Emma', className: 'Grade 8', average: '91%', attendance: '96%', status: 'Excellent' },
]

const alerts = [
  'Michael has an English assignment due tomorrow.',
  'School fee balance of $280 is due this month.',
  'Emma received a new Mathematics result.',
]

const tips = [
  'Ask Michael to read 20 minutes daily to improve English fluency.',
  'Physics performance improves when weekly problem practice is consistent.',
  'Set a weekend review block for pending assignments.',
]

export default function ParentDashboard() {
  const { user, logout } = useAuth()
  const [activeSection, setActiveSection] = useState<ParentSection>('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'parent',
      text: 'How is Michael performing?',
    },
    {
      id: '2',
      sender: 'ai',
      text: "Michael's average score increased by 8% this term. Strongest subjects: Mathematics and Physics. Needs improvement: English.",
    },
  ])

  const activeNav = useMemo(
    () => navItems.find((item) => item.id === activeSection) ?? navItems[0],
    [activeSection]
  )

  const sendMessage = () => {
    if (!input.trim()) return

    const question = input.trim()
    setMessages((current) => [
      ...current,
      { id: String(current.length + 1), sender: 'parent', text: question },
      {
        id: String(current.length + 2),
        sender: 'ai',
        text: `InsightParent can review "${question}" using grades, attendance, fees, reports, and assignment records.`,
      },
    ])
    setInput('')
  }

  const selectSection = (section: ParentSection) => {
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
                <h1 className="text-xl font-bold text-gradient">Parent Portal</h1>
              </div>
              <button className="btn-ghost p-2 lg:hidden" onClick={() => setIsSidebarOpen(false)} aria-label="Close menu">
                <X size={18} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3">
              <div className="mb-3 rounded-lg border border-primary/20 bg-primary/10 p-3">
                <p className="text-xs uppercase text-muted">Signed in as</p>
                <p className="truncate font-semibold">{user?.name ?? 'Parent User'}</p>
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
            <div className="mx-auto flex max-w-7xl items-center gap-3">
              <button className="btn-ghost p-2 lg:hidden" onClick={() => setIsSidebarOpen(true)} aria-label="Open menu">
                <Menu size={20} />
              </button>
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase text-muted">Parent Dashboard</p>
                <h2 className="truncate text-xl font-bold">{activeNav.label}</h2>
              </div>
              <div className="hidden rounded-full border border-border bg-card px-3 py-2 text-sm text-muted md:block">
                {activeNav.description}
              </div>
            </div>
          </header>

          <section className="flex-1 overflow-y-auto px-4 py-6">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
              <div className="space-y-6">
                {(activeSection === 'dashboard' || activeSection === 'assistant') && (
                  <AssistantPanel
                    messages={messages}
                    input={input}
                    setInput={setInput}
                    sendMessage={sendMessage}
                  />
                )}

                {activeSection === 'dashboard' && <DashboardPanel />}
                {activeSection === 'children' && <ChildrenPanel />}
                {activeSection === 'performance' && <PerformancePanel />}
                {activeSection === 'attendance' && <AttendancePanel />}
                {activeSection === 'fees' && <FeesPanel />}
                {activeSection === 'assignments' && <AssignmentsPanel />}
                {activeSection === 'reports' && <ReportsPanel />}
                {activeSection === 'notifications' && <NotificationsPanel />}
                {activeSection === 'profile' && <ProfilePanel />}
                {activeSection === 'settings' && <SettingsPanel />}
              </div>

              <aside className="space-y-6">
                <InsightPanel />
                <SidePanel title="Alerts" items={alerts} icon={Bell} tone="red" />
                <SidePanel title="Tips" items={tips} icon={CheckCircle2} />
              </aside>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

function AssistantPanel({
  messages,
  input,
  setInput,
  sendMessage,
}: {
  messages: ChatMessage[]
  input: string
  setInput: (value: string) => void
  sendMessage: () => void
}) {
  return (
    <div className="flex min-h-[520px] flex-col overflow-hidden rounded-lg border border-primary/25 bg-card/80 shadow-soft backdrop-blur">
      <div className="border-b border-border p-4">
        <p className="text-sm text-muted">AI Parent Assistant</p>
        <h3 className="heading-3">InsightParent</h3>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === 'parent' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-2xl rounded-lg p-4 ${
                message.sender === 'parent'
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
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && sendMessage()}
            placeholder="Ask about performance, attendance, fees, assignments, or reports..."
            className="min-h-12 flex-1 rounded-lg border border-border px-4 input-focus"
          />
          <button className="btn-primary px-4" onClick={sendMessage} aria-label="Send message">
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}

function DashboardPanel() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <MetricCard title="Children" value="2" detail="Active profiles" />
      <MetricCard title="Performance" value="+8%" detail="Michael improved this term" />
      <MetricCard title="Attendance" value="94%" detail="Family average" />
      <MetricCard title="School Fees" value="$280" detail="Due this month" tone="red" />
    </div>
  )
}

function ChildrenPanel() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {childProfiles.map((child) => (
        <div key={child.name} className="card-hover">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="heading-3">{child.name}</h3>
              <p className="text-sm text-muted">{child.className}</p>
            </div>
            <span className="badge-primary">{child.status}</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-accent p-3">
              <p className="text-muted">Average</p>
              <p className="text-2xl font-bold text-primary-light">{child.average}</p>
            </div>
            <div className="rounded-lg bg-accent p-3">
              <p className="text-muted">Attendance</p>
              <p className="text-2xl font-bold text-secondary-light">{child.attendance}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function PerformancePanel() {
  return (
    <div className="card-base">
      <h3 className="heading-3 mb-4">Academic Performance</h3>
      <div className="space-y-3">
        {['Mathematics - 92%', 'Physics - 89%', 'English - 71%', 'Chemistry - 84%'].map((subject) => (
          <div key={subject} className="rounded-lg border border-border bg-background/50 p-3">
            {subject}
          </div>
        ))}
      </div>
    </div>
  )
}

function AttendancePanel() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <MetricCard title="Michael" value="94%" detail="2 absences this term" />
      <MetricCard title="Emma" value="96%" detail="1 absence this term" />
      <MetricCard title="AI Insight" value="Stable" detail="No attendance risk" />
    </div>
  )
}

function FeesPanel() {
  return (
    <div className="card-base">
      <h3 className="heading-3 mb-4">School Fees</h3>
      <div className="space-y-3">
        {[
          ['Tuition Fee', '$500'],
          ['Activity Fee', '$50'],
          ['Paid', '$270'],
          ['Total Due', '$280'],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between rounded-lg border border-border bg-background/50 p-3">
            <span>{label}</span>
            <span className={label === 'Total Due' ? 'font-bold text-secondary-light' : 'font-semibold'}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function AssignmentsPanel() {
  return (
    <SidePanel
      title="Assignments"
      items={['Michael: English essay due tomorrow', 'Emma: Mathematics quiz submitted', 'Michael: Physics lab report graded']}
      icon={MessageSquare}
    />
  )
}

function ReportsPanel() {
  return (
    <SidePanel
      title="Reports"
      items={['Current term report ready', 'Attendance report generated', 'AI performance summary available']}
      icon={FileText}
    />
  )
}

function NotificationsPanel() {
  return <SidePanel title="Notifications" items={alerts} icon={Bell} tone="red" />
}

function ProfilePanel() {
  return (
    <SidePanel
      title="Profile"
      items={['Personal information', 'Linked children', 'Contact preferences', 'Emergency contacts']}
      icon={User}
    />
  )
}

function SettingsPanel() {
  return (
    <SidePanel
      title="Settings"
      items={['Theme', 'Notifications', 'Security', 'AI preferences']}
      icon={Settings}
    />
  )
}

function InsightPanel() {
  return (
    <div className="card-base">
      <p className="text-sm text-muted">InsightParent</p>
      <h3 className="heading-3 mb-4">Michael's Progress</h3>
      <p className="text-sm text-muted">Average score increased by 8% this term.</p>

      <div className="mt-5 space-y-4">
        <div>
          <h4 className="mb-2 font-semibold text-primary-light">Strongest Subjects</h4>
          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2"><CheckCircle2 size={16} /> Mathematics</p>
            <p className="flex items-center gap-2"><CheckCircle2 size={16} /> Physics</p>
          </div>
        </div>

        <div>
          <h4 className="mb-2 font-semibold text-secondary-light">Needs Improvement</h4>
          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2"><CheckCircle2 size={16} /> English</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function MetricCard({ title, value, detail, tone = 'blue' }: { title: string; value: string; detail: string; tone?: 'blue' | 'red' }) {
  return (
    <div className="card-base">
      <p className="text-sm text-muted">{title}</p>
      <div className={tone === 'red' ? 'mt-2 text-3xl font-bold text-secondary-light' : 'mt-2 text-3xl font-bold text-primary-light'}>
        {value}
      </div>
      <p className="mt-1 text-sm text-muted">{detail}</p>
    </div>
  )
}

function SidePanel({ title, items, icon: Icon, tone = 'blue' }: { title: string; items: string[]; icon: LucideIcon; tone?: 'blue' | 'red' }) {
  return (
    <div className="card-base">
      <div className="mb-4 flex items-center gap-3">
        <Icon size={20} className={tone === 'red' ? 'text-secondary-light' : 'text-primary-light'} />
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
