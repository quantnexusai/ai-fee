'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import AuthModal from './AuthModal'
import { Menu, X, User } from 'lucide-react'

export default function Header() {
  const { user, profile, signOut } = useAuth()
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin')
  const [mobileOpen, setMobileOpen] = useState(false)

  const openAuth = (mode: 'signin' | 'signup') => {
    setAuthMode(mode)
    setAuthOpen(true)
    setMobileOpen(false)
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-paper-100/95 backdrop-blur-sm border-b border-paper-300">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Brand */}
          <Link href="/" className="font-display text-2xl text-ink-900 tracking-tight">
            ai<span className="text-terracotta-500">fee</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/about" className="nav-link">about</Link>
            {user ? (
              <>
                <Link href="/dashboard" className="nav-link">dashboard</Link>
                {profile?.username && (
                  <Link href={`/user/${profile.username}`} className="nav-link">my page</Link>
                )}
                <button onClick={signOut} className="nav-link">sign out</button>
                <Link href="/dashboard" className="flex items-center gap-2">
                  <div className="avatar avatar-sm">
                    {profile?.first_name?.charAt(0) || <User className="h-4 w-4" />}
                  </div>
                </Link>
              </>
            ) : (
              <>
                <button onClick={() => openAuth('signin')} className="nav-link">sign in</button>
                <button onClick={() => openAuth('signup')} className="btn-primary btn-sm">
                  start creating
                </button>
              </>
            )}
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-ink-500 hover:text-ink-700 transition-colors"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-paper-300 bg-paper-100 px-6 py-4 space-y-3">
            <Link href="/about" className="block nav-link py-2" onClick={() => setMobileOpen(false)}>about</Link>
            {user ? (
              <>
                <Link href="/dashboard" className="block nav-link py-2" onClick={() => setMobileOpen(false)}>dashboard</Link>
                {profile?.username && (
                  <Link href={`/user/${profile.username}`} className="block nav-link py-2" onClick={() => setMobileOpen(false)}>my page</Link>
                )}
                <button onClick={() => { signOut(); setMobileOpen(false) }} className="block nav-link py-2">sign out</button>
              </>
            ) : (
              <>
                <button onClick={() => openAuth('signin')} className="block nav-link py-2">sign in</button>
                <button onClick={() => openAuth('signup')} className="block btn-primary btn-sm w-full mt-2">
                  start creating
                </button>
              </>
            )}
          </div>
        )}
      </header>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} initialMode={authMode} />
    </>
  )
}
