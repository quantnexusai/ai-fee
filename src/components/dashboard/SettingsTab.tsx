'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Loader2, Shield, CreditCard, AlertTriangle } from 'lucide-react'

export default function SettingsTab() {
  const { profile, isDemo, updatePassword } = useAuth()
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [passwordSuccess, setPasswordSuccess] = useState(false)
  const [passwordError, setPasswordError] = useState<string | null>(null)

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordError(null)

    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match')
      return
    }

    setPasswordLoading(true)
    const { error } = await updatePassword(newPassword)
    if (error) {
      setPasswordError(error.message)
    } else {
      setPasswordSuccess(true)
      setNewPassword('')
      setConfirmPassword('')
      setTimeout(() => setPasswordSuccess(false), 3000)
    }
    setPasswordLoading(false)
  }

  return (
    <div className="max-w-2xl space-y-8">
      {/* Account Info */}
      <div className="card p-8">
        <h3 className="font-display text-lg text-ink-900 mb-4">Account</h3>
        <div>
          <p className="label mb-1">email</p>
          <p className="font-body text-sm text-ink-600">{profile?.email}</p>
        </div>
      </div>

      {/* Change Password */}
      <div className="card p-8">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="h-5 w-5 text-ink-400" />
          <h3 className="font-display text-lg text-ink-900">Change Password</h3>
        </div>
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <label className="field-label">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="input"
              placeholder="••••••••"
              required
              minLength={6}
            />
          </div>
          <div>
            <label className="field-label">Confirm New Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="input"
              placeholder="••••••••"
              required
              minLength={6}
            />
          </div>

          {passwordError && (
            <div className="p-3 bg-red-50 border border-red-200">
              <p className="text-sm text-red-600">{passwordError}</p>
            </div>
          )}

          {passwordSuccess && (
            <div className="p-3 bg-sage-50 border border-sage-200">
              <p className="text-sm text-sage-700">Password updated successfully!</p>
            </div>
          )}

          <button type="submit" disabled={passwordLoading} className="btn-primary">
            {passwordLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            update password
          </button>
        </form>
      </div>

      {/* Payment Setup */}
      <div className="card p-8">
        <div className="flex items-center gap-2 mb-4">
          <CreditCard className="h-5 w-5 text-ink-400" />
          <h3 className="font-display text-lg text-ink-900">Payment Setup</h3>
        </div>
        <div className="space-y-3">
          <div>
            <p className="label mb-1">status</p>
            <span className={profile?.can_accept_payments ? 'badge-sage' : 'badge-ink'}>
              {profile?.can_accept_payments ? 'active' : 'not configured'}
            </span>
          </div>
          {profile?.seller_id && (
            <div>
              <p className="label mb-1">seller id</p>
              <p className="font-body text-sm text-ink-600">{profile.seller_id}</p>
            </div>
          )}
          <p className="font-body text-xs text-ink-300 mt-2">
            Payment processing integration coming soon. Connect your Stripe account to start receiving payments.
          </p>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="card p-8 border-red-200">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="h-5 w-5 text-red-500" />
          <h3 className="font-display text-lg text-red-700">Danger Zone</h3>
        </div>
        <p className="font-body text-sm text-ink-400 mb-4">
          Deleting your account is permanent and cannot be undone. All your data, posts,
          products, and payment history will be removed.
        </p>
        <button className="btn btn-sm border border-red-300 text-red-600 hover:bg-red-50">
          delete account
        </button>
      </div>

      {isDemo && (
        <p className="font-body text-xs text-ink-300 text-center">
          Demo mode — changes are simulated and will not persist.
        </p>
      )}
    </div>
  )
}
