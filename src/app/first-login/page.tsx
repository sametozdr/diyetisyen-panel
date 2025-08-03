'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, Shield, CheckCircle, AlertCircle, Heart } from 'lucide-react'

// Logo Component
function LogoComponent({ className, size = 'large' }: { className?: string, size?: 'small' | 'large' }) {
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

function FirstLoginContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get('email') || ''

  const [formData, setFormData] = useState({
    email: email,
    tempPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [kvkkConsents, setKvkkConsents] = useState({
    dataProcessing: false,
    marketing: false,
    analytics: false,
    thirdParty: false
  })

  const [showTempPassword, setShowTempPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [step, setStep] = useState(1) // 1: Password, 2: KVKK

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setError('')
  }

  const handleConsentChange = (field: string, value: boolean) => {
    setKvkkConsents(prev => ({ ...prev, [field]: value }))
  }

  const validatePassword = (password: string) => {
    const minLength = password.length >= 8
    const hasUpper = /[A-Z]/.test(password)
    const hasLower = /[a-z]/.test(password)
    const hasNumber = /\d/.test(password)
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password)
    
    return {
      minLength,
      hasUpper,
      hasLower,
      hasNumber,
      hasSpecial,
      isValid: minLength && hasUpper && hasLower && hasNumber && hasSpecial
    }
  }

  const handlePasswordStep = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.tempPassword || !formData.newPassword || !formData.confirmPassword) {
      setError('Lütfen tüm alanları doldurun')
      return
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError('Yeni şifreler eşleşmiyor')
      return
    }

    const passwordValidation = validatePassword(formData.newPassword)
    if (!passwordValidation.isValid) {
      setError('Şifre güvenlik gereksinimlerini karşılamıyor')
      return
    }

    setStep(2)
  }

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // KVKK zorunlu onayları kontrol et
    if (!kvkkConsents.dataProcessing) {
      setError('Kişisel veri işleme onayı zorunludur')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/first-login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          tempPassword: formData.tempPassword,
          newPassword: formData.newPassword,
          kvkkConsents
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Bir hata oluştu')
      }

      // Başarılı giriş - dashboard'a yönlendir
      if (data.user.role === 'PATIENT') {
        router.push('/dashboard/patient')
      } else {
        router.push('/dashboard/admin')
      }

    } catch (error) {
      setError(error instanceof Error ? error.message : 'Bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const passwordValidation = validatePassword(formData.newPassword)

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-orange-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
            <LogoComponent className="w-full h-full" size="small" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Hesap Aktivasyonu</h1>
          <p className="text-gray-600 mt-2">
            {step === 1 ? 'Yeni şifrenizi belirleyin' : 'KVKK onaylarınızı verin'}
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 1 ? 'bg-pink-500 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              1
            </div>
            <div className={`w-16 h-1 ${step >= 2 ? 'bg-pink-500' : 'bg-gray-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 2 ? 'bg-pink-500 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              2
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {step === 1 ? (
            /* Password Step */
            <form onSubmit={handlePasswordStep} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  E-posta Adresi
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent bg-gray-50"
                  placeholder="ornek@email.com"
                  required
                  readOnly
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Geçici Şifre
                </label>
                <div className="relative">
                  <input
                    type={showTempPassword ? 'text' : 'password'}
                    value={formData.tempPassword}
                    onChange={(e) => handleInputChange('tempPassword', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent pr-12"
                    placeholder="Size verilen geçici şifre"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowTempPassword(!showTempPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showTempPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Yeni Şifre
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={formData.newPassword}
                    onChange={(e) => handleInputChange('newPassword', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent pr-12"
                    placeholder="Yeni güvenli şifreniz"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                
                {/* Password Strength Indicator */}
                {formData.newPassword && (
                  <div className="mt-3 space-y-2">
                    <div className="text-xs text-gray-600">Şifre Gereksinimleri:</div>
                    <div className="space-y-1">
                      <div className={`flex items-center space-x-2 text-xs ${passwordValidation.minLength ? 'text-green-600' : 'text-red-600'}`}>
                        {passwordValidation.minLength ? <CheckCircle className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        <span>En az 8 karakter</span>
                      </div>
                      <div className={`flex items-center space-x-2 text-xs ${passwordValidation.hasUpper ? 'text-green-600' : 'text-red-600'}`}>
                        {passwordValidation.hasUpper ? <CheckCircle className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        <span>Büyük harf (A-Z)</span>
                      </div>
                      <div className={`flex items-center space-x-2 text-xs ${passwordValidation.hasLower ? 'text-green-600' : 'text-red-600'}`}>
                        {passwordValidation.hasLower ? <CheckCircle className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        <span>Küçük harf (a-z)</span>
                      </div>
                      <div className={`flex items-center space-x-2 text-xs ${passwordValidation.hasNumber ? 'text-green-600' : 'text-red-600'}`}>
                        {passwordValidation.hasNumber ? <CheckCircle className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        <span>Rakam (0-9)</span>
                      </div>
                      <div className={`flex items-center space-x-2 text-xs ${passwordValidation.hasSpecial ? 'text-green-600' : 'text-red-600'}`}>
                        {passwordValidation.hasSpecial ? <CheckCircle className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        <span>Özel karakter (!@#$%^&*)</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Yeni Şifre (Tekrar)
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent pr-12"
                    placeholder="Yeni şifrenizi tekrar girin"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {formData.confirmPassword && formData.newPassword !== formData.confirmPassword && (
                  <p className="mt-1 text-xs text-red-600">Şifreler eşleşmiyor</p>
                )}
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white py-3 px-4 rounded-lg font-medium hover:from-pink-600 hover:to-orange-500 transition-colors"
              >
                Devam Et
              </button>
            </form>
          ) : (
            /* KVKK Step */
            <form onSubmit={handleFinalSubmit} className="space-y-6">
              <div className="text-center mb-6">
                <Shield className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900">KVKK Aydınlatma ve Onay</h3>
                <p className="text-sm text-gray-600 mt-2">
                  Kişisel verilerinizin işlenmesi için onayınıza ihtiyacımız var
                </p>
              </div>

              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="dataProcessing"
                      checked={kvkkConsents.dataProcessing}
                      onChange={(e) => handleConsentChange('dataProcessing', e.target.checked)}
                      className="mt-1 h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
                      required
                    />
                    <div className="flex-1">
                      <label htmlFor="dataProcessing" className="text-sm font-medium text-gray-900 cursor-pointer">
                        Kişisel Veri İşleme Onayı *
                      </label>
                      <p className="text-xs text-gray-600 mt-1">
                        Kişisel verilerimin, beslenme danışmanlığı hizmeti verilmesi, sağlık durumum takibi ve 
                        iletişim kurulması amacıyla işlenmesine açık rıza veriyorum.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="marketing"
                      checked={kvkkConsents.marketing}
                      onChange={(e) => handleConsentChange('marketing', e.target.checked)}
                      className="mt-1 h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
                    />
                    <div className="flex-1">
                      <label htmlFor="marketing" className="text-sm font-medium text-gray-900 cursor-pointer">
                        Pazarlama İletişimi
                      </label>
                      <p className="text-xs text-gray-600 mt-1">
                        Beslenme önerileri, sağlıklı yaşam ipuçları ve kampanya bilgileri için 
                        iletişim kurulmasına izin veriyorum.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="analytics"
                      checked={kvkkConsents.analytics}
                      onChange={(e) => handleConsentChange('analytics', e.target.checked)}
                      className="mt-1 h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
                    />
                    <div className="flex-1">
                      <label htmlFor="analytics" className="text-sm font-medium text-gray-900 cursor-pointer">
                        Analitik ve İyileştirme
                      </label>
                      <p className="text-xs text-gray-600 mt-1">
                        Hizmet kalitesini artırmak için kullanım verilerimin analiz edilmesine 
                        izin veriyorum.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="text-sm font-medium text-blue-900 mb-2">Haklarınız</h4>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>• Kişisel verilerinize erişim hakkı</li>
                  <li>• Verilerin düzeltilmesini isteme hakkı</li>
                  <li>• Verilerin silinmesini isteme hakkı</li>
                  <li>• Onayınızı geri çekme hakkı</li>
                  <li>• Veri taşınabilirliği hakkı</li>
                </ul>
                <p className="text-xs text-blue-700 mt-2">
                  Detaylı bilgi için <Link href="#" className="underline">Gizlilik Politikamızı</Link> inceleyebilirsiniz.
                </p>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  Geri
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-pink-500 to-orange-400 text-white py-3 px-4 rounded-lg font-medium hover:from-pink-600 hover:to-orange-500 transition-colors disabled:opacity-50"
                >
                  {loading ? 'İşleniyor...' : 'Hesabı Aktifleştir'}
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Sorun mu yaşıyorsunuz?{' '}
            <Link href="#" className="text-pink-600 hover:text-pink-700 font-medium">
              İletişime geçin
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function FirstLoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FirstLoginContent />
    </Suspense>
  )
} 