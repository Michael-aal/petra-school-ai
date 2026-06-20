/**
 * 404 Not Found Page
 */

import { Link } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center">
        <AlertCircle size={64} className="mx-auto text-secondary mb-6" />
        <h1 className="heading-1 mb-4">404 - Page Not Found</h1>
        <p className="text-muted mb-8 max-w-md">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-primary">
          Go Home
        </Link>
      </div>
    </div>
  )
}
