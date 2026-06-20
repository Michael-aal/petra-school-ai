/**
 * Teacher Dashboard
 * Displays teacher-specific information and class management
 */

import { useAuth } from '@/context/AuthContext'
import { LogOut } from 'lucide-react'

export default function TeacherDashboard() {
  const { user, logout } = useAuth()

  return (
    <div className="container-max py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="heading-1 mb-2">Welcome, {user?.name}!</h1>
          <p className="text-muted">Manage your classes, students, and assignments</p>
        </div>
        <button className="btn-outline gap-2 border-secondary text-secondary-light hover:bg-secondary hover:text-white" onClick={logout}>
          <LogOut size={18} />
          Log Out
        </button>
      </div>

      <div className="grid-responsive mb-8">
        <div className="card-base">
          <h3 className="heading-4 mb-2">Classes</h3>
          <div className="text-3xl font-bold text-primary">4</div>
          <p className="text-muted text-sm">Active class sections</p>
        </div>

        <div className="card-base">
          <h3 className="heading-4 mb-2">Students</h3>
          <div className="text-3xl font-bold text-primary">120</div>
          <p className="text-muted text-sm">Total students taught</p>
        </div>

        <div className="card-base">
          <h3 className="heading-4 mb-2">Pending Assignments</h3>
          <div className="text-3xl font-bold text-primary">8</div>
          <p className="text-muted text-sm">Need grading</p>
        </div>

        <div className="card-base">
          <h3 className="heading-4 mb-2">Class Avg Attendance</h3>
          <div className="text-3xl font-bold text-primary">91%</div>
          <p className="text-muted text-sm">Across all classes</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-base">
          <h2 className="heading-3 mb-4">My Classes</h2>
          <div className="space-y-4">
            {['Mathematics - Grade 10', 'Physics - Grade 11', 'Algebra - Grade 9', 'Geometry - Grade 10'].map((cls, i) => (
              <div key={i} className="border-b border-border pb-4 last:border-0">
                <h4 className="font-semibold mb-2">{cls}</h4>
                <p className="text-sm text-muted">Students: {25 + i} | Period {i + 1}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card-base">
          <h2 className="heading-3 mb-4">Recent Activity</h2>
          <div className="space-y-3 text-sm">
            <p className="text-muted">📝 15 new assignment submissions today</p>
            <p className="text-muted">⏰ 3 classes scheduled for tomorrow</p>
            <p className="text-muted">📊 Grade book updated: 45 submissions graded</p>
            <p className="text-muted">📢 2 class announcements sent</p>
          </div>
        </div>
      </div>
    </div>
  )
}
