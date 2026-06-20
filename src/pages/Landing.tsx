/**
 * Landing Page
 * Public homepage for unauthenticated users
 */

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Users, Zap, Award } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container-max flex items-center justify-between py-4">
          <div className="heading-3 text-gradient">Petra School AI</div>
          <div className="flex gap-4">
            <Link to="/dashboard" className="btn-ghost">
              Login
            </Link>
            <Link to="/register" className="btn-primary">
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container-max py-20 md:py-32">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="heading-1 mb-6">Enterprise School Management & AI Assistant</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto mb-8">
            Petra School AI is a comprehensive platform that combines school management, student engagement, and AI-powered assistance
            for students, parents, teachers, and administrators.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/register" className="btn-primary px-6 py-3 flex items-center gap-2">
              Get Started <ArrowRight size={20} />
            </Link>
            <Link to="/login" className="btn-outline px-6 py-3">
              Login
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="bg-accent py-20">
        <div className="container-max">
          <h2 className="heading-2 text-center mb-12">Key Features</h2>
          <div className="grid-responsive">
            {[
              {
                icon: <Zap size={32} />,
                title: 'AI Chat Assistant',
                description: 'Ask questions about school events, exams, fees, and more in real-time',
              },
              {
                icon: <BookOpen size={32} />,
                title: 'Academic Portal',
                description: 'Track assignments, results, and academic progress in one place',
              },
              {
                icon: <Users size={32} />,
                title: 'Family Connect',
                description: 'Parents can monitor attendance, fees, and school notices',
              },
              {
                icon: <Award size={32} />,
                title: 'Admin Dashboard',
                description: 'Complete school management with analytics and user management',
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                className="card-hover text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="text-primary mb-4 flex justify-center">{feature.icon}</div>
                <h3 className="heading-4 mb-2">{feature.title}</h3>
                <p className="text-muted">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary via-primary-dark to-secondary py-16 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to transform your school?</h2>
          <p className="text-lg opacity-90 mb-8">Join schools using Petra AI for better management and engagement</p>
          <Link to="/register" className="btn-outline border-white text-white hover:bg-white hover:text-primary px-8 py-3">
            Start Free Trial
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-accent">
        <div className="container-max text-center text-muted">
          <p>&copy; 2024 Petra School AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
