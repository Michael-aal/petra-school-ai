/**
 * Forgot Password Page
 */

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'

export default function ForgotPassword() {
  const { forgotPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setIsLoading(true)

    try {
      await forgotPassword(email)
      setSuccess('Check your email for password reset instructions')
      setEmail('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send reset email')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="card-base w-full max-w-md">
        <h1 className="heading-2 text-center mb-2">Reset Password</h1>
        <p className="text-muted text-center mb-8">Enter your email to receive reset instructions</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="bg-secondary/10 text-secondary p-3 rounded-lg text-sm">{error}</div>}
          {success && <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm">{success}</div>}

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg input-focus"
              required
            />
          </div>

          <button type="submit" disabled={isLoading} className="btn-primary w-full py-3">
            {isLoading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-muted">
          <a href="/login" className="text-primary hover:underline">Back to login</a>
        </div>
      </div>
    </div>
  )
}
