'use client'

import PatientRegistration from '@/components/admin/PatientRegistration'
import { AdminSidebar } from '@/components/admin/SharedComponents'

export default function PatientRegistrationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen">
        <AdminSidebar 
          currentView="patient-registration"
          onViewChange={() => {}}
        />
        
        <div className="flex-1 overflow-auto">
          <PatientRegistration />
        </div>
      </div>
    </div>
  )
} 