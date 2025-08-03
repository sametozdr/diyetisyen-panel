'use client'

import DashboardOverview from '@/components/admin/DashboardOverview'
import { AdminSidebar } from '@/components/admin/SharedComponents'

export default function AdminDashboard() {
                return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen">
        <AdminSidebar 
          currentView="dashboard"
          onViewChange={() => {}}
        />
        
        <div className="flex-1 overflow-auto">
          <DashboardOverview />
        </div>
                    </div>
    </div>
  )
} 