'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { isDemoMode, demoProfile, demoCreators, demoPosts, demoProducts, demoPayments, demoGoals } from '@/lib/demo-data'
import { supabase } from '@/lib/supabase'
import { getInitials } from '@/lib/utils'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DemoBanner from '@/components/DemoBanner'
import DonationWidget from '@/components/creator/DonationWidget'
import PostCard from '@/components/creator/PostCard'
import ProductCard from '@/components/creator/ProductCard'
import GoalProgress from '@/components/creator/GoalProgress'
import SupporterWall from '@/components/creator/SupporterWall'
import { Loader2 } from 'lucide-react'
import type { Profile, Post, Product, Payment, Goal } from '@/lib/types'

type CreatorTab = 'posts' | 'products' | 'goals'

export default function CreatorPage() {
  const params = useParams()
  const username = params.username as string
  const { isDemo } = useAuth()

  const [creator, setCreator] = useState<Profile | null>(null)
  const [posts, setPosts] = useState<Post[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<CreatorTab>('posts')

  useEffect(() => {
    if (isDemoMode()) {
      const allCreators = [demoProfile, ...demoCreators]
      const found = allCreators.find(c => c.username === username) || demoProfile
      setCreator(found)
      setPosts(demoPosts.filter(p => p.user_id === found.id))
      setProducts(demoProducts.filter(p => p.user_id === found.id))
      setPayments(demoPayments.filter(p => p.beneficiary_id === found.id))
      setGoals(demoGoals.filter(g => g.user_id === found.id))
      setLoading(false)
      return
    }

    const fetchCreator = async () => {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('username', username)
        .single()

      if (!profileData) {
        setLoading(false)
        return
      }

      setCreator(profileData)

      const [postsRes, productsRes, paymentsRes, goalsRes] = await Promise.all([
        supabase.from('posts').select('*').eq('user_id', profileData.id).order('created_at', { ascending: false }),
        supabase.from('products').select('*').eq('user_id', profileData.id).order('created_at', { ascending: false }),
        supabase.from('payments').select('*').eq('beneficiary_id', profileData.id).eq('visibility_status', 'public').order('created_at', { ascending: false }).limit(10),
        supabase.from('goals').select('*').eq('user_id', profileData.id).order('created_at', { ascending: false }),
      ])

      if (postsRes.data) setPosts(postsRes.data)
      if (productsRes.data) setProducts(productsRes.data)
      if (paymentsRes.data) setPayments(paymentsRes.data)
      if (goalsRes.data) setGoals(goalsRes.data)
      setLoading(false)
    }

    fetchCreator()
  }, [username])

  if (loading) {
    return (
      <div className="min-h-screen bg-paper-100 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-terracotta-500" />
      </div>
    )
  }

  if (!creator) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="font-display text-6xl text-paper-300 mb-4">?</p>
            <h1 className="font-display text-2xl text-ink-900 mb-2">Creator not found</h1>
            <p className="font-body text-sm text-ink-400">No creator with the username @{username} exists.</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const tabs: { key: CreatorTab; label: string; count: number }[] = [
    { key: 'posts', label: 'posts', count: posts.length },
    { key: 'products', label: 'products', count: products.length },
    { key: 'goals', label: 'goals', count: goals.length },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {isDemo && <DemoBanner />}
      <Header />

      <main className="flex-1">
        {/* Cover area */}
        <div className="h-48 md:h-64 bg-gradient-to-br from-paper-300 to-paper-200 relative">
          <div className="absolute inset-0 gradient-breathe opacity-50" />
        </div>

        {/* Profile info */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 -mt-16 relative z-10">
            {/* Left column: avatar + info */}
            <div className="flex-1">
              <div className="avatar avatar-xl border-4 border-paper-100 mb-4">
                {getInitials(creator.first_name, creator.last_name)}
              </div>
              <h1 className="font-display text-display-sm text-ink-900 mb-1">
                {creator.first_name} {creator.last_name}
              </h1>
              <p className="font-body text-sm text-ink-400 mb-4">@{creator.username}</p>
              {creator.about_me && (
                <p className="font-body text-sm text-ink-600 leading-relaxed max-w-xl">
                  {creator.about_me}
                </p>
              )}

              {/* Tabs */}
              <div className="flex gap-6 mt-8 border-b border-paper-300">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`tab ${activeTab === tab.key ? 'tab-active' : ''}`}
                  >
                    {tab.label} <span className="text-ink-300 ml-1">{tab.count}</span>
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div className="py-8">
                {activeTab === 'posts' && (
                  <div className="space-y-4">
                    {posts.length === 0 ? (
                      <p className="font-body text-sm text-ink-300 py-8 text-center">No posts yet.</p>
                    ) : (
                      posts.map((post) => (
                        <PostCard key={post.id} post={post} creator={creator} />
                      ))
                    )}
                  </div>
                )}

                {activeTab === 'products' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {products.length === 0 ? (
                      <p className="font-body text-sm text-ink-300 py-8 text-center col-span-full">No products yet.</p>
                    ) : (
                      products.map((product) => (
                        <ProductCard key={product.id} product={product} isDemo={isDemo} />
                      ))
                    )}
                  </div>
                )}

                {activeTab === 'goals' && (
                  <div className="space-y-4">
                    {goals.length === 0 ? (
                      <p className="font-body text-sm text-ink-300 py-8 text-center">No goals yet.</p>
                    ) : (
                      goals.map((goal) => (
                        <GoalProgress key={goal.id} goal={goal} />
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right sidebar */}
            <div className="w-full md:w-80 space-y-6 mt-8 md:mt-16">
              <DonationWidget creator={creator} isDemo={isDemo} />
              {goals.filter(g => !g.is_completed).length > 0 && (
                <div>
                  <h3 className="label mb-3">current goal</h3>
                  <GoalProgress goal={goals.filter(g => !g.is_completed)[0]} />
                </div>
              )}
              <SupporterWall payments={payments} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
