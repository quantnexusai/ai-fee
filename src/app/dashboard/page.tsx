'use client'

import { useState } from 'react'
import DashboardNav from '@/components/dashboard/DashboardNav'
import HomeTab from '@/components/dashboard/HomeTab'
import SettingsTab from '@/components/dashboard/SettingsTab'
import ExploreTab from '@/components/dashboard/ExploreTab'
import ReceivedGivenTab from '@/components/dashboard/ReceivedGivenTab'
import FollowingTab from '@/components/dashboard/FollowingTab'
import ShopTab from '@/components/dashboard/ShopTab'
import type { DashboardTab } from '@/components/dashboard/DashboardNav'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('home')

  return (
    <div>
      <DashboardNav activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="mt-8">
        {activeTab === 'home' && <HomeTab />}
        {activeTab === 'settings' && <SettingsTab />}
        {activeTab === 'explore' && <ExploreTab />}
        {activeTab === 'received' && <ReceivedGivenTab />}
        {activeTab === 'following' && <FollowingTab />}
        {activeTab === 'shop' && <ShopTab />}
      </div>
    </div>
  )
}
