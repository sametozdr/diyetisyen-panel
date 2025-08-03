'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Users, Calendar, FileText, BarChart3, Settings, Heart, UserPlus, Shield } from 'lucide-react'

// Logo Component
export function LogoComponent({ className, size = 'small' }: { className?: string, size?: 'small' | 'large' }) {
  const [logoError, setLogoError] = useState(false)
  
  const sizeClasses = size === 'large' 
    ? 'w-64 h-64' 
    : 'w-full h-full'
  
  if (logoError) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        {size === 'large' ? (
          <div className="text-center">
            <Heart className="w-16 h-16 text-pink-500 mx-auto mb-4" />
            <div className="text-2xl font-bold text-gray-800">Elçin Çalış</div>
            <div className="text-lg text-gray-600">Diyetisyen</div>
          </div>
        ) : (
          <Heart className="w-5 h-5 text-white" />
        )}
      </div>
    )
  }
  
  return (
    <img 
      src="/images/logo.png" 
      alt={size === 'large' ? "Diyetisyen Elçin Çalış Logo" : "Logo"}
      className={`${sizeClasses} object-contain ${size === 'large' ? 'p-4' : ''}`}
      onError={() => setLogoError(true)}
    />
  )
}

// Sidebar Component
export function AdminSidebar({ currentView, onViewChange }: { 
  currentView: string, 
  onViewChange: (view: string) => void 
}) {
  const router = useRouter()
  
  const menuItems = [
    { id: 'dashboard', label: 'Genel Bakış', icon: BarChart3, route: '/dashboard/admin' },
    { id: 'patients', label: 'Danışanlar', icon: Users, route: '/dashboard/admin/patients' },
    { id: 'patient-registration', label: 'Danışan Ekleme', icon: UserPlus, route: '/dashboard/admin/patient-registration' },
    { id: 'admin-management', label: 'Yönetici Ekleme', icon: Shield, route: '/dashboard/admin/admin-management' },
    { id: 'settings', label: 'Ayarlar', icon: Settings, route: '/dashboard/admin/settings' }
  ]

  return (
    <div className="w-64 bg-white shadow-sm h-full">
      <div className="p-6">
        <LogoComponent className="w-12 h-12" />
      </div>
      <nav className="mt-8">
        <div className="px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => router.push(item.route as any)}
              className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                currentView === item.id
                  ? 'bg-blue-50 text-blue-600' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}

// Page Header Component
export function PageHeader({ 
  title, 
  subtitle, 
  action 
}: { 
  title: string, 
  subtitle?: string, 
  action?: React.ReactNode 
}) {
  return (
    <div className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            {subtitle && (
              <p className="mt-1 text-sm text-gray-600">{subtitle}</p>
            )}
          </div>
          {action}
        </div>
      </div>
    </div>
  )
}

// Stats Card Component
export function StatsCard({ 
  title, 
  value, 
  icon: Icon, 
  iconColor, 
  iconBg 
}: { 
  title: string, 
  value: string | number, 
  icon: any, 
  iconColor: string, 
  iconBg: string 
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-3 ${iconBg} rounded-full`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
      </div>
    </div>
  )
}

// Loading Component
export function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-8">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )
}

// Empty State Component
export function EmptyState({ 
  icon: Icon, 
  title, 
  description, 
  action 
}: { 
  icon: any, 
  title: string, 
  description: string, 
  action?: React.ReactNode 
}) {
  return (
    <div className="text-center py-12">
      <Icon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6">{description}</p>
      {action}
    </div>
  )
} 