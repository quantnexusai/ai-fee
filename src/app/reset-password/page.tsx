'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Lock, Loader2, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const { updatePassword, isDemo } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    try {
      const { error } = await updatePassword(password)
      if (error) throw error
      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper-100 px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="font-display text-3xl text-ink-900 tracking-tight">
            ai<span className="text-terracotta-500">fee</span>
          </Link>
        </div>

        <div className="card p-8">
          {success ? (
            <div className="text-center">
              <CheckCircle className="h-12 w-12 text-sage-500 mx-auto mb-4" />
              <h2 className="font-display text-2xl text-ink-900 mb-2">Password updated</h2>
              <p className="font-body text-sm text-ink-400 mb-6">
                Your password has been successfully updated.
              </p>
              <Link href="/" className="btn-primary">go home</Link>
            </div>
          ) : (
            <>
              <h2 className="font-display text-2xl text-ink-900 mb-2">Set new password</h2>
              <p className="font-body text-sm text-ink-400 mb-6">
                Enter your new password below.
              </p>

              {isDemo && (
                <div className="mb-4 p-3 bg-terracotta-50 border border-terracotta-200">
                  <p className="text-sm font-body text-terracotta-800">
                    Demo mode: Password update will be simulated.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="field-label">New Password</label>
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

                <div>
                  <label className="field-label">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-300" />
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="input pl-10"
                      placeholder="••••••••"
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <button type="submit" disabled={loading} className="w-full btn-primary">
                  {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                  update password
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
