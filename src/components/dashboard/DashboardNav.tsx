'use client'

import { Home, Settings, Compass, ArrowLeftRight, Users, ShoppingBag } from 'lucide-react'

export type DashboardTab = 'home' | 'settings' | 'explore' | 'received' | 'following' | 'shop'

interface DashboardNavProps {
  activeTab: DashboardTab
  setActiveTab: (tab: DashboardTab) => void
}

const tabs: { key: DashboardTab; label: string; icon: typeof Home }[] = [
  { key: 'home', label: 'home', icon: Home },
  { key: 'settings', label: 'settings', icon: Settings },
  { key: 'explore', label: 'explore', icon: Compass },
  { key: 'received', label: 'received & given', icon: ArrowLeftRight },
  { key: 'following', label: 'following', icon: Users },
  { key: 'shop', label: 'shop', icon: ShoppingBag },
]

export default function DashboardNav({ activeTab, setActiveTab }: DashboardNavProps) {
  return (
    <div className="border-b border-paper-300 overflow-x-auto">
      <nav className="flex gap-6 min-w-max">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`tab flex items-center gap-2 ${activeTab === t.key ? 'tab-active' : ''}`}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
