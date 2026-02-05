'use client'

import { useState } from 'react'
import { X, Mail, Lock, User, AtSign, Loader2 } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  initialMode?: 'signin' | 'signup' | 'reset'
}

export default function AuthModal({ isOpen, onClose, initialMode = 'signin' }: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>(initialMode)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const { signIn, signUp, resetPassword, isDemo } = useAuth()

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setLoading(true)

    try {
      if (mode === 'signin') {
        const { error } = await signIn(email, password)
        if (error) throw error
        onClose()
      } else if (mode === 'signup') {
        const { error } = await signUp(email, password, firstName, lastName, username)
        if (error) throw error
        if (!isDemo) {
          setSuccess('Check your email for a confirmation link!')
        } else {
          onClose()
        }
      } else if (mode === 'reset') {
        const { error } = await resetPassword(email)
        if (error) throw error
        setSuccess('Check your email for a password reset link!')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-paper-50 border border-paper-400 shadow-2xl w-full max-w-md mx-4 p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-ink-300 hover:text-ink-600 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="font-display text-3xl text-ink-900 mb-6">
          {mode === 'signin' && 'Welcome back'}
          {mode === 'signup' && 'Create your page'}
          {mode === 'reset' && 'Reset password'}
        </h2>

        {isDemo && (
          <div className="mb-4 p-3 bg-terracotta-50 border border-terracotta-200">
            <p className="text-sm font-body text-terracotta-800">
              Demo mode: Any credentials will work for local preview.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <>
              <div>
                <label className="field-label">Username</label>
                <div className="relative">
                  <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-300" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                    className="input pl-10"
                    placeholder="yourname"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="field-label">First Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-300" />
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="input pl-10"
                      placeholder="Jane"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="field-label">Last Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-300" />
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="input pl-10"
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          <div>
            <label className="field-label">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-300" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input pl-10"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          {mode !== 'reset' && (
            <div>
              <label className="field-label">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-300" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input pl-10"
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-50 border border-red-200">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {success && (
            <div className="p-3 bg-sage-50 border border-sage-200">
              <p className="text-sm text-sage-700">{success}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {mode === 'signin' && 'sign in'}
            {mode === 'signup' && 'create account'}
            {mode === 'reset' && 'send reset link'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm font-body">
          {mode === 'signin' && (
            <>
              <button
                onClick={() => setMode('reset')}
                className="text-ink-400 hover:text-terracotta-600 transition-colors"
              >
                forgot password?
              </button>
              <p className="mt-2 text-ink-400">
                don&apos;t have an account?{' '}
                <button
                  onClick={() => setMode('signup')}
                  className="text-terracotta-600 hover:text-terracotta-700 font-medium"
                >
                  sign up
                </button>
              </p>
            </>
          )}
          {mode === 'signup' && (
            <p className="text-ink-400">
              already have an account?{' '}
              <button
                onClick={() => setMode('signin')}
                className="text-terracotta-600 hover:text-terracotta-700 font-medium"
              >
                sign in
              </button>
            </p>
          )}
          {mode === 'reset' && (
            <button
              onClick={() => setMode('signin')}
              className="text-ink-400 hover:text-terracotta-600 transition-colors"
            >
              back to sign in
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
