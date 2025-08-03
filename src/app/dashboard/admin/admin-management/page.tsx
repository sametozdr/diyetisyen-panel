'use client'

import AdminManagement from '@/components/admin/AdminManagement'
import { AdminSidebar } from '@/components/admin/SharedComponents'

export default function AdminManagementPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen">
        <AdminSidebar 
          currentView="admin-management"
          onViewChange={() => {}}
        />
        
        <div className="flex-1 overflow-auto">
          <AdminManagement />
        </div>
      </div>
    </div>
  )
} 