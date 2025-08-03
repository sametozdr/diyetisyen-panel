'use client'

import SystemSettings from '@/components/admin/Settings'
import { AdminSidebar } from '@/components/admin/SharedComponents'

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen">
        <AdminSidebar 
          currentView="settings"
          onViewChange={() => {}}
        />
        
        <div className="flex-1 overflow-auto">
          <SystemSettings />
        </div>
      </div>
    </div>
  )
} 