'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { isDemoMode, demoCreators, demoProfile, demoPosts, demoProducts, demoPayments } from '@/lib/demo-data'
import { formatCurrency, formatDate, getInitials } from '@/lib/utils'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DemoBanner from '@/components/DemoBanner'
import { Loader2, Users, DollarSign, FileText, Package, Search, Shield, ShieldOff } from 'lucide-react'
import type { Profile } from '@/lib/types'

type AdminTab = 'users' | 'content' | 'stats'

export default function AdminPage() {
  const { user, profile, loading, isDemo } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<AdminTab>('users')
  const [search, setSearch] = useState('')
  const [allUsers, setAllUsers] = useState<Profile[]>([])

  useEffect(() => {
    if (!loading && (!user || (!profile?.is_admin && !isDemo))) {
      router.push('/dashboard')
    }
  }, [user, profile, loading, isDemo, router])

  useEffect(() => {
    if (isDemoMode()) {
      setAllUsers([demoProfile, ...demoCreators])
    }
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-paper-100 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-terracotta-500" />
      </div>
    )
  }

  const allPosts = isDemo ? demoPosts : []
  const allProducts = isDemo ? demoProducts : []
  const allPayments = isDemo ? demoPayments : []
  const totalRevenue = allPayments.reduce((sum, p) => sum + p.amount, 0)

  const filteredUsers = allUsers.filter(u => {
    const query = search.toLowerCase()
    return !query ||
      u.username?.toLowerCase().includes(query) ||
      u.first_name?.toLowerCase().includes(query) ||
      u.last_name?.toLowerCase().includes(query) ||
      u.email.toLowerCase().includes(query)
  })

  const tabs: { key: AdminTab; label: string }[] = [
    { key: 'users', label: 'users' },
    { key: 'content', label: 'content' },
    { key: 'stats', label: 'analytics' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-paper-100">
      {isDemo && <DemoBanner />}
      <Header />

      <div className="max-w-6xl mx-auto w-full px-6 py-8 flex-1">
        <div className="mb-6">
          <p className="label mb-1">admin panel</p>
          <h1 className="font-display text-display-sm text-ink-900">Platform Management</h1>
        </div>

        {/* Stats overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="card flex items-center gap-3">
            <Users className="h-5 w-5 text-ink-400" />
            <div>
              <p className="font-display text-xl text-ink-900">{allUsers.length}</p>
              <p className="label">total users</p>
            </div>
          </div>
          <div className="card flex items-center gap-3">
            <DollarSign className="h-5 w-5 text-sage-500" />
            <div>
              <p className="font-display text-xl text-ink-900">{formatCurrency(totalRevenue)}</p>
              <p className="label">total revenue</p>
            </div>
          </div>
          <div className="card flex items-center gap-3">
            <FileText className="h-5 w-5 text-ink-400" />
            <div>
              <p className="font-display text-xl text-ink-900">{allPosts.length}</p>
              <p className="label">total posts</p>
            </div>
          </div>
          <div className="card flex items-center gap-3">
            <Package className="h-5 w-5 text-ink-400" />
            <div>
              <p className="font-display text-xl text-ink-900">{allProducts.length}</p>
              <p className="label">total products</p>
            </div>
          </div>
        </div>

        {/* Tab nav */}
        <div className="flex gap-6 border-b border-paper-300 mb-6">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`tab ${activeTab === t.key ? 'tab-active' : ''}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === 'users' && (
          <div>
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-300" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users..."
                className="input pl-11"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Joined</th>
                    <th>Admin</th>
                    <th>Payments</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(u => (
                    <tr key={u.id}>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="avatar avatar-sm text-xs">
                            {getInitials(u.first_name, u.last_name)}
                          </div>
                          <span className="font-medium">{u.first_name} {u.last_name}</span>
                        </div>
                      </td>
                      <td className="text-ink-400">@{u.username}</td>
                      <td className="text-ink-400">{u.email}</td>
                      <td className="text-ink-400">{formatDate(u.created_at)}</td>
                      <td>
                        {u.is_admin ? (
                          <Shield className="h-4 w-4 text-sage-500" />
                        ) : (
                          <ShieldOff className="h-4 w-4 text-ink-300" />
                        )}
                      </td>
                      <td>
                        <span className={u.can_accept_payments ? 'badge-sage' : 'badge-ink'}>
                          {u.can_accept_payments ? 'active' : 'inactive'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-base text-ink-900 mb-3">Recent Posts</h3>
              <div className="space-y-2">
                {allPosts.slice(0, 5).map(post => (
                  <div key={post.id} className="card flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="font-body text-sm text-ink-700 line-clamp-1">{post.description}</p>
                      <p className="font-body text-xs text-ink-300 mt-1">{formatDate(post.created_at)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-base text-ink-900 mb-3">Recent Products</h3>
              <div className="space-y-2">
                {allProducts.slice(0, 5).map(product => (
                  <div key={product.id} className="card flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="font-body text-sm font-medium text-ink-700">{product.name}</p>
                      <p className="font-body text-xs text-ink-400 line-clamp-1">{product.description}</p>
                    </div>
                    <span className="badge-terracotta flex-shrink-0 ml-4">{formatCurrency(product.price)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="space-y-6">
            <div className="card p-8">
              <h3 className="font-display text-base text-ink-900 mb-4">Revenue Overview</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="label mb-1">total transactions</p>
                  <p className="font-display text-2xl text-ink-900">{allPayments.length}</p>
                </div>
                <div>
                  <p className="label mb-1">total revenue</p>
                  <p className="font-display text-2xl text-sage-600">{formatCurrency(totalRevenue)}</p>
                </div>
                <div>
                  <p className="label mb-1">average donation</p>
                  <p className="font-display text-2xl text-ink-900">
                    {allPayments.length > 0 ? formatCurrency(totalRevenue / allPayments.length) : '$0'}
                  </p>
                </div>
              </div>
            </div>

            <div className="card p-8">
              <h3 className="font-display text-base text-ink-900 mb-4">Top Creators by Revenue</h3>
              <div className="space-y-3">
                {allUsers
                  .map(u => ({
                    ...u,
                    revenue: allPayments.filter(p => p.beneficiary_id === u.id).reduce((sum, p) => sum + p.amount, 0),
                  }))
                  .sort((a, b) => b.revenue - a.revenue)
                  .filter(u => u.revenue > 0)
                  .slice(0, 5)
                  .map(u => (
                    <div key={u.id} className="flex items-center justify-between py-2 border-b border-paper-300 last:border-0">
                      <div className="flex items-center gap-2">
                        <div className="avatar avatar-sm text-xs">
                          {getInitials(u.first_name, u.last_name)}
                        </div>
                        <span className="font-body text-sm text-ink-700">@{u.username}</span>
                      </div>
                      <span className="font-body text-sm font-medium text-sage-600">{formatCurrency(u.revenue)}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
