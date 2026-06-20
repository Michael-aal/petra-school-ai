/**
 * Settings Page
 */

import { useState } from 'react'

export default function Settings() {
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className="container-max py-8">
      <h1 className="heading-1 mb-8">Settings</h1>

      <div className="max-w-2xl">
        <div className="card-base space-y-6">
          {/* Notification Settings */}
          <div className="border-b border-border pb-6">
            <h2 className="heading-3 mb-4">Notification Settings</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">Enable email notifications</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <span className="text-sm">Assignment reminders</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <span className="text-sm">School announcements</span>
              </label>
            </div>
          </div>

          {/* Display Settings */}
          <div className="border-b border-border pb-6">
            <h2 className="heading-3 mb-4">Display Settings</h2>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm">Dark mode</span>
            </label>
          </div>

          {/* Privacy Settings */}
          <div>
            <h2 className="heading-3 mb-4">Privacy & Security</h2>
            <button className="btn-outline">Change Password</button>
          </div>
        </div>
      </div>
    </div>
  )
}
