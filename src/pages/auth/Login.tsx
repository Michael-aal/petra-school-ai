import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { DEMO_USERS } from '@/constants'
import { UserRole } from '@/types'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [role, setRole] = useState<UserRole>(UserRole.STUDENT)
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)

  // safer lookup (prevents undefined crashes)
  const demoUser = DEMO_USERS?.[role as keyof typeof DEMO_USERS]

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      setError('')
      setIsLoading(true)

      await login({
        email,
        password,
        role,
      })

      navigate(`/dashboard/${role.toLowerCase()}`)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="card-base w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-2">
          Petra School AI
        </h1>

        <p className="text-center text-muted mb-6">
          Sign in to your account
        </p>

        {error && (
          <div className="bg-secondary/15 text-secondary-light border border-secondary/40 p-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <select
            value={role}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setRole(e.target.value as UserRole)
            }
            className="w-full border border-border rounded-lg p-2 input-focus"
          >
            <option value={UserRole.STUDENT}>Student</option>
            <option value={UserRole.PARENT}>Parent</option>
            <option value={UserRole.TEACHER}>Teacher</option>
            <option value={UserRole.ADMIN}>Admin</option>
          </select>

          <input
            type="email"
            placeholder={demoUser?.email ?? 'Enter email'}
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEmail(e.target.value)
            }
            className="w-full border border-border rounded-lg p-2 input-focus"
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setPassword(e.target.value)
            }
            className="w-full border border-border rounded-lg p-2 input-focus"
          />

          {demoUser && (
            <div className="bg-primary/10 border border-primary/30 p-3 rounded text-sm text-foreground">
              <p>Email: {demoUser.email}</p>
              <p>Password: {demoUser.password}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full py-3"
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
