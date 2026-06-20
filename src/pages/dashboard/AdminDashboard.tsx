/**
 * Admin Dashboard
 * Displays system-wide analytics and management tools
 */

import { LogOut } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function AdminDashboard() {
  const { logout } = useAuth()

  return (
    <div className="container-max py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="heading-1 mb-2">Admin Dashboard</h1>
          <p className="text-muted">System overview and management tools</p>
        </div>
        <button className="btn-outline gap-2 border-secondary text-secondary-light hover:bg-secondary hover:text-white" onClick={logout}>
          <LogOut size={18} />
          Log Out
        </button>
      </div>

      <div className="grid-responsive mb-8">
        <div className="card-base">
          <h3 className="heading-4 mb-2">Total Users</h3>
          <div className="text-3xl font-bold text-primary">1,245</div>
          <p className="text-muted text-sm">Active system users</p>
        </div>

        <div className="card-base">
          <h3 className="heading-4 mb-2">Students</h3>
          <div className="text-3xl font-bold text-primary">890</div>
          <p className="text-muted text-sm">Enrolled students</p>
        </div>

        <div className="card-base">
          <h3 className="heading-4 mb-2">Teachers</h3>
          <div className="text-3xl font-bold text-primary">145</div>
          <p className="text-muted text-sm">Teaching staff</p>
        </div>

        <div className="card-base">
          <h3 className="heading-4 mb-2">Attendance Rate</h3>
          <div className="text-3xl font-bold text-primary">92.5%</div>
          <p className="text-muted text-sm">School-wide average</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card-base">
            <h2 className="heading-3 mb-4">System Statistics</h2>
            <div className="space-y-4">
              <div className="border-b border-border pb-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total Assignments</span>
                  <span className="text-2xl font-bold text-primary">1,234</span>
                </div>
              </div>
              <div className="border-b border-border pb-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">School Announcements</span>
                  <span className="text-2xl font-bold text-primary">156</span>
                </div>
              </div>
              <div className="border-b border-border pb-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Chat Messages</span>
                  <span className="text-2xl font-bold text-primary">45,678</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Knowledge Base Articles</span>
                  <span className="text-2xl font-bold text-primary">287</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="card-base">
            <h2 className="heading-3 mb-4">Management</h2>
            <div className="space-y-2">
              <button className="btn-ghost w-full text-left py-2 px-3">👥 User Management</button>
              <button className="btn-ghost w-full text-left py-2 px-3">📊 Analytics</button>
              <button className="btn-ghost w-full text-left py-2 px-3">📅 Calendar Settings</button>
              <button className="btn-ghost w-full text-left py-2 px-3">📝 Knowledge Base</button>
              <button className="btn-ghost w-full text-left py-2 px-3">⚙️ System Settings</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
