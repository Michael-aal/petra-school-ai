/**
 * User Profile Page
 */

import { useAuth } from '@/context/AuthContext'
import { User } from 'lucide-react'

export default function Profile() {
  const { user } = useAuth()

  return (
    <div className="container-max py-8">
      <h1 className="heading-1 mb-8">My Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="card-base text-center">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <User size={48} className="text-primary" />
          </div>
          <h2 className="heading-3">{user?.name}</h2>
          <p className="text-muted">{user?.email}</p>
          <div className="mt-4 space-y-2">
            <p className="text-sm"><strong>Role:</strong> {user?.role}</p>
            <p className="text-sm"><strong>ID:</strong> {user?.id}</p>
            <p className="text-sm"><strong>Joined:</strong> {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
          </div>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2 card-base">
          <h2 className="heading-3 mb-4">Personal Information</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted">Full Name</label>
              <input type="text" value={user?.name || ''} disabled className="w-full mt-1 px-4 py-2 bg-accent rounded-lg" />
            </div>
            <div>
              <label className="text-sm text-muted">Email Address</label>
              <input type="email" value={user?.email || ''} disabled className="w-full mt-1 px-4 py-2 bg-accent rounded-lg" />
            </div>
            <div>
              <label className="text-sm text-muted">Role</label>
              <input type="text" value={user?.role || ''} disabled className="w-full mt-1 px-4 py-2 bg-accent rounded-lg" />
            </div>
            <button className="btn-primary mt-6">Edit Profile</button>
          </div>
        </div>
      </div>
    </div>
  )
}
