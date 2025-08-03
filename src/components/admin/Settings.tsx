'use client'

import { useState, useEffect } from 'react'
import { Settings, Save, RefreshCw, Database, Shield, Mail, Bell, Palette, Globe, CheckCircle, AlertCircle } from 'lucide-react'
import { PageHeader, LoadingSpinner, StatsCard } from './SharedComponents'

export default function SystemSettings() {
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('general')
  const [settings, setSettings] = useState({
    general: {
      siteName: 'Diyetisyen Elçin Çalış',
      siteDescription: 'Profesyonel diyetisyen hizmetleri',
      contactEmail: 'info@diyetisyen.com',
      contactPhone: '0555 123 4567',
      address: 'İstanbul, Türkiye',
      workingHours: '09:00 - 18:00',
      timezone: 'Europe/Istanbul'
    },
    appearance: {
      theme: 'light',
      primaryColor: '#3B82F6',
      logoUrl: '/images/logo.png',
      faviconUrl: '/favicon.ico',
      headerColor: '#FFFFFF',
      sidebarColor: '#F9FAFB'
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      appointmentReminders: true,
      systemAlerts: true,
      marketingEmails: false
    },
    security: {
      sessionTimeout: 30,
      passwordMinLength: 8,
      requireTwoFactor: false,
      allowGuestAccess: false,
      ipWhitelist: '',
      maxLoginAttempts: 5
    },
    backup: {
      autoBackup: true,
      backupFrequency: 'daily',
      backupRetention: 30,
      backupLocation: 'cloud',
      lastBackup: new Date().toISOString()
    }
  })

  const handleSave = async () => {
    try {
      setLoading(true)
      // API call will be implemented later
      await new Promise(resolve => setTimeout(resolve, 1000))
      alert('Ayarlar başarıyla kaydedildi!')
    } catch (error) {
      console.error('Error saving settings:', error)
      alert('Ayarlar kaydedilirken hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const handleBackup = async () => {
    try {
      setLoading(true)
      // API call will be implemented later
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert('Yedekleme işlemi tamamlandı!')
      setSettings(prev => ({
        ...prev,
        backup: {
          ...prev.backup,
          lastBackup: new Date().toISOString()
        }
      }))
    } catch (error) {
      console.error('Error creating backup:', error)
      alert('Yedekleme sırasında hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const tabs = [
    { id: 'general', label: 'Genel', icon: Settings },
    { id: 'appearance', label: 'Görünüm', icon: Palette },
    { id: 'notifications', label: 'Bildirimler', icon: Bell },
    { id: 'security', label: 'Güvenlik', icon: Shield },
    { id: 'backup', label: 'Yedekleme', icon: Database }
  ]

  const renderGeneralTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Genel Ayarlar</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Site Adı</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={settings.general.siteName}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                general: { ...prev.general, siteName: e.target.value }
              }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">İletişim E-posta</label>
            <input
              type="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={settings.general.contactEmail}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                general: { ...prev.general, contactEmail: e.target.value }
              }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
            <input
              type="tel"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={settings.general.contactPhone}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                general: { ...prev.general, contactPhone: e.target.value }
              }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Çalışma Saatleri</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={settings.general.workingHours}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                general: { ...prev.general, workingHours: e.target.value }
              }))}
            />
          </div>
        </div>
        
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Adres</label>
          <textarea
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={settings.general.address}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              general: { ...prev.general, address: e.target.value }
            }))}
          />
        </div>
      </div>
    </div>
  )

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Bildirim Ayarları</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">E-posta Bildirimleri</label>
              <p className="text-sm text-gray-500">Sistem bildirimleri e-posta ile gönderilsin</p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications.emailNotifications}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                notifications: { ...prev.notifications, emailNotifications: e.target.checked }
              }))}
              className="h-4 w-4 text-blue-600 rounded"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Randevu Hatırlatıcıları</label>
              <p className="text-sm text-gray-500">Yaklaşan randevular için hatırlatıcı gönder</p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications.appointmentReminders}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                notifications: { ...prev.notifications, appointmentReminders: e.target.checked }
              }))}
              className="h-4 w-4 text-blue-600 rounded"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Sistem Uyarıları</label>
              <p className="text-sm text-gray-500">Kritik sistem uyarılarını göster</p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications.systemAlerts}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                notifications: { ...prev.notifications, systemAlerts: e.target.checked }
              }))}
              className="h-4 w-4 text-blue-600 rounded"
            />
          </div>
        </div>
      </div>
    </div>
  )

  const renderSecurityTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Güvenlik Ayarları</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Oturum Zaman Aşımı (dakika)</label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={settings.security.sessionTimeout}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                security: { ...prev.security, sessionTimeout: parseInt(e.target.value) }
              }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Şifre Uzunluğu</label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={settings.security.passwordMinLength}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                security: { ...prev.security, passwordMinLength: parseInt(e.target.value) }
              }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Maksimum Giriş Denemesi</label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={settings.security.maxLoginAttempts}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                security: { ...prev.security, maxLoginAttempts: parseInt(e.target.value) }
              }))}
            />
          </div>
        </div>
        
        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">İki Faktörlü Kimlik Doğrulama</label>
              <p className="text-sm text-gray-500">Ekstra güvenlik için 2FA'yı etkinleştir</p>
            </div>
            <input
              type="checkbox"
              checked={settings.security.requireTwoFactor}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                security: { ...prev.security, requireTwoFactor: e.target.checked }
              }))}
              className="h-4 w-4 text-blue-600 rounded"
            />
          </div>
        </div>
      </div>
    </div>
  )

  const renderBackupTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Yedekleme Ayarları</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Yedekleme Sıklığı</label>
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={settings.backup.backupFrequency}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                backup: { ...prev.backup, backupFrequency: e.target.value }
              }))}
            >
              <option value="daily">Günlük</option>
              <option value="weekly">Haftalık</option>
              <option value="monthly">Aylık</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Yedek Saklama Süresi (gün)</label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={settings.backup.backupRetention}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                backup: { ...prev.backup, backupRetention: parseInt(e.target.value) }
              }))}
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-6">
          <div>
            <label className="text-sm font-medium text-gray-700">Otomatik Yedekleme</label>
            <p className="text-sm text-gray-500">Otomatik yedekleme işlemini etkinleştir</p>
          </div>
          <input
            type="checkbox"
            checked={settings.backup.autoBackup}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              backup: { ...prev.backup, autoBackup: e.target.checked }
            }))}
            className="h-4 w-4 text-blue-600 rounded"
          />
        </div>
        
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Son Yedekleme</p>
              <p className="text-sm text-gray-500">
                {new Date(settings.backup.lastBackup).toLocaleDateString('tr-TR')} {new Date(settings.backup.lastBackup).toLocaleTimeString('tr-TR')}
              </p>
            </div>
            <button
              onClick={handleBackup}
              disabled={loading}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              <span>Şimdi Yedekle</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderCurrentTab = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralTab()
      case 'notifications':
        return renderNotificationsTab()
      case 'security':
        return renderSecurityTab()
      case 'backup':
        return renderBackupTab()
      default:
        return (
          <div className="text-center py-16">
            <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Bu sekme henüz hazır değil</h3>
            <p className="text-gray-600">Diğer ayarlar yakında eklenecek</p>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader 
        title="Sistem Ayarları" 
        subtitle="Genel sistem ayarlarını yönet"
        action={
          <button
            onClick={handleSave}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 flex items-center space-x-2"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              <Save className="w-5 h-5" />
            )}
            <span>Ayarları Kaydet</span>
          </button>
        }
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatsCard
              title="Sistem Durumu"
              value="Aktif"
              icon={CheckCircle}
              iconColor="text-green-600"
              iconBg="bg-green-100"
            />
            
            <StatsCard
              title="Son Yedekleme"
              value="Bugün"
              icon={Database}
              iconColor="text-blue-600"
              iconBg="bg-blue-100"
            />
            
            <StatsCard
              title="Güvenlik"
              value="Güvenli"
              icon={Shield}
              iconColor="text-purple-600"
              iconBg="bg-purple-100"
            />
            
            <StatsCard
              title="Bildirimler"
              value="Aktif"
              icon={Bell}
              iconColor="text-orange-600"
              iconBg="bg-orange-100"
            />
          </div>

          {/* Settings Navigation */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
            
            <div className="p-6">
              {renderCurrentTab()}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 