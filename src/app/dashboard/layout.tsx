'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DemoBanner from '@/components/DemoBanner'
import { Loader2 } from 'lucide-react'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, loading, isDemo } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user && !isDemo) {
      router.push('/')
    }
  }, [user, loading, isDemo, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-paper-100 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-terracotta-500" />
      </div>
    )
  }

  if (!user && !isDemo) return null

  return (
    <div className="min-h-screen flex flex-col bg-paper-100">
      {isDemo && <DemoBanner />}
      <Header />
      <div className="max-w-6xl mx-auto w-full px-6 py-8 flex-1">
        {children}
      </div>
      <Footer />
    </div>
  )
}
