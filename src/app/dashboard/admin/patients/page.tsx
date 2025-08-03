'use client'

import PatientManagement from '@/components/admin/PatientManagement'
import { AdminSidebar } from '@/components/admin/SharedComponents'

export default function PatientManagementPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen">
        <AdminSidebar 
          currentView="patients"
          onViewChange={() => {}}
        />
        
        <div className="flex-1 overflow-auto">
          <PatientManagement />
        </div>
      </div>
    </div>
  )
} 