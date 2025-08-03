'use client'

import { useState, useEffect } from 'react'
import { Users, Calendar, FileText, TrendingUp, User, Clock, CheckCircle } from 'lucide-react'
import { PageHeader, StatsCard, LoadingSpinner } from './SharedComponents'

interface DashboardData {
  totalPatients: number
  weeklyAppointments: number
  activePlans: number
  successRate: number
  recentPatients: any[]
}

export default function DashboardOverview() {
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    totalPatients: 0,
    weeklyAppointments: 0,
    activePlans: 0,
    successRate: 0,
    recentPatients: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      
      // Load patients data
      const patientsResponse = await fetch('/api/patients')
      const patientsResult = await patientsResponse.json()
      
      if (patientsResult.success) {
        const patients = patientsResult.data || []
        
        setDashboardData({
          totalPatients: patients.length,
          weeklyAppointments: 12, // Mock data
          activePlans: Math.floor(patients.length * 0.8),
          successRate: 85,
          recentPatients: patients.slice(0, 5)
        })
      }
    } catch (error) {
      console.error('Dashboard data loading error:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <PageHeader 
          title="Genel Bakış" 
          subtitle="Sistem durumu ve istatistikler"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <LoadingSpinner />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader 
        title="Genel Bakış" 
        subtitle="Sistem durumu ve istatistikler"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Toplam Danışan"
              value={dashboardData.totalPatients}
              icon={Users}
              iconColor="text-blue-600"
              iconBg="bg-blue-100"
            />
            
            <StatsCard
              title="Bu Hafta"
              value={dashboardData.weeklyAppointments}
              icon={Calendar}
              iconColor="text-green-600"
              iconBg="bg-green-100"
            />
            
            <StatsCard
              title="Aktif Planlar"
              value={dashboardData.activePlans}
              icon={FileText}
              iconColor="text-purple-600"
              iconBg="bg-purple-100"
            />
            
            <StatsCard
              title="Başarı Oranı"
              value={`${dashboardData.successRate}%`}
              icon={TrendingUp}
              iconColor="text-orange-600"
              iconBg="bg-orange-100"
            />
          </div>

          {/* Recent Patients */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Son Danışanlar</h3>
              <p className="text-sm text-gray-600 mt-1">En son kaydedilen danışanlar</p>
            </div>
            <div className="p-6">
              {dashboardData.recentPatients.length > 0 ? (
                <div className="space-y-4">
                  {dashboardData.recentPatients.map((patient, index) => (
                    <div 
                      key={index} 
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {patient.name} {patient.surname}
                          </p>
                          <p className="text-sm text-gray-600">{patient.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {new Date(patient.createdAt).toLocaleDateString('tr-TR')}
                        </p>
                        <p className="text-sm text-gray-600">Kayıt Tarihi</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900">Henüz danışan yok</h3>
                  <p className="text-gray-600">İlk danışanınızı eklemek için danışan ekleme sayfasını kullanın</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900">Bugünkü Randevular</h4>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-2">5</p>
              <p className="text-sm text-gray-600">Toplam randevu sayısı</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900">Tamamlanan İşlemler</h4>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-2">23</p>
              <p className="text-sm text-gray-600">Bu hafta tamamlanan</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Clock className="w-5 h-5 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900">Bekleyen İşlemler</h4>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-2">7</p>
              <p className="text-sm text-gray-600">Takip gereken danışanlar</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 