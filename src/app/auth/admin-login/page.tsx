'use client'

import { useState } from 'react'
import { Shield, Eye, EyeOff, ArrowLeft, Heart, Lock } from 'lucide-react'
import Link from 'next/link'

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.email || !formData.password) {
      alert('Lütfen e-posta ve parola alanlarını doldurun')
      return
    }

    try {
      const response = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      })

      const data = await response.json()

      if (response.ok && data.success) {
        // Giriş başarılı, token'ları localStorage'a da sakla (opsiyonel)
        localStorage.setItem('accessToken', data.accessToken)
        localStorage.setItem('refreshToken', data.refreshToken)
        localStorage.setItem('user', JSON.stringify(data.user))
        
        // Admin dashboard'a yönlendir
        window.location.href = '/dashboard/admin'
      } else {
        // Hata mesajını göster
        alert(data.error || 'Giriş başarısız')
      }
    } catch (error) {
      console.error('Giriş hatası:', error)
      alert('Bir hata oluştu. Lütfen tekrar deneyin.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="p-6">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <Link href="/" className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Ana Sayfa</span>
          </Link>
          <div className="flex items-center space-x-3">
            <Heart className="w-8 h-8 text-pink-500" />
            <span className="text-xl font-semibold text-white">Diyetisyen Elçin Çalış</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full">
          {/* Admin Login Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-gray-700 to-gray-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Yönetici Girişi</h1>
              <p className="text-gray-600">Sistem yönetim paneline erişim</p>
            </div>

            {/* Security Warning */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-3">
                <Lock className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-amber-800 mb-1">Güvenlik Uyarısı</h3>
                  <p className="text-sm text-amber-700">
                    Bu alan sadece yetkili yöneticiler içindir. Tüm giriş denemeleri kayıt altına alınır.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Yönetici E-posta
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-gray-500 focus:ring-2 focus:ring-gray-200 focus:outline-none transition-colors"
                  placeholder="admin@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Yönetici Parolası
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    required
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:border-gray-500 focus:ring-2 focus:ring-gray-200 focus:outline-none transition-colors"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="h-4 w-4 text-gray-600 focus:ring-gray-500 border-gray-300 rounded" />
                  <span className="ml-2 text-sm text-gray-600">Güvenli cihaz</span>
                </label>
                <a href="/auth/admin-forgot-password" className="text-sm text-gray-600 hover:text-gray-500">
                  Parolamı unuttum
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-gray-700 to-gray-900 text-white py-3 px-4 rounded-lg font-semibold hover:from-gray-800 hover:to-gray-950 transition-all transform hover:scale-105 shadow-lg"
              >
                Yönetici Girişi
              </button>
            </form>

            {/* Security Features */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center space-x-3 text-sm text-gray-500">
                <Shield className="w-4 h-4" />
                <span>2FA Koruması Aktif</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-500">
                <Lock className="w-4 h-4" />
                <span>SSL Şifreleme</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-500">
                <Eye className="w-4 h-4" />
                <span>Audit Log Kaydı</span>
              </div>
            </div>

            {/* Patient Link */}
            <div className="mt-8 text-center pt-6 border-t border-gray-200">
              <p className="text-gray-600">
                Danışan mısınız?{' '}
                <Link href="/auth/patient-login" className="text-pink-600 hover:text-pink-500 font-semibold">
                  Danışan Girişi
                </Link>
              </p>
            </div>

            {/* KVKK Compliance */}
            <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-800 text-center">
                Bu sistem KVKK uyumludur. Tüm işlemler kayıt altına alınır.
              </p>
            </div>
          </div>

          {/* System Info */}
          <div className="mt-6 text-center text-gray-400 text-xs">
            <p>Sistem Versiyonu: v1.0.0 | Son Güncelleme: 2024</p>
          </div>
        </div>
      </div>
    </div>
  )
} 