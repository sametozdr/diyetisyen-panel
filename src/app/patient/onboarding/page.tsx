'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Lock, Shield, CheckCircle, ArrowRight, Heart, AlertCircle } from 'lucide-react'

export default function PatientOnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [patientData, setPatientData] = useState<any>(null)
  
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  })
  
  const [kvkkConsents, setKvkkConsents] = useState({
    personalDataProcessing: false,
    communicationConsent: false,
    marketingConsent: false,
    thirdPartySharing: false
  })

  // Get patient data from localStorage
  useEffect(() => {
    const storedPatientData = localStorage.getItem('patientData')
    if (storedPatientData) {
      try {
        const parsed = JSON.parse(storedPatientData)
        setPatientData(parsed)
      } catch (error) {
        console.error('Error parsing patient data:', error)
      }
    }
    
    if (!storedPatientData) {
      // Eğer patient data yoksa login'e yönlendir
      router.push('/auth/patient-login')
    }
  }, [router])

  const validatePassword = (password: string) => {
    const minLength = 8
    const hasUpperCase = /[A-Z]/.test(password)
    const hasLowerCase = /[a-z]/.test(password)
    const hasNumber = /\d/.test(password)
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)

    return {
      isValid: password.length >= minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar,
      errors: [
        ...(password.length < minLength ? ['En az 8 karakter olmalı'] : []),
        ...(!hasUpperCase ? ['En az 1 büyük harf içermeli'] : []),
        ...(!hasLowerCase ? ['En az 1 küçük harf içermeli'] : []),
        ...(!hasNumber ? ['En az 1 rakam içermeli'] : []),
        ...(!hasSpecialChar ? ['En az 1 özel karakter içermeli'] : [])
      ]
    }
  }

  const handlePasswordStep = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      setError('Lütfen tüm alanları doldurun')
      return
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError('Yeni şifreler eşleşmiyor')
      return
    }

    const passwordValidation = validatePassword(formData.newPassword)
    if (!passwordValidation.isValid) {
      setError('Şifre güvenlik gereksinimlerini karşılamıyor:\n' + passwordValidation.errors.join('\n'))
      return
    }

    setError(null)
    setStep(2)
  }

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // KVKK zorunlu onayları kontrol et
    if (!kvkkConsents.personalDataProcessing) {
      setError('Kişisel veri işleme onayı zorunludur')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/patients/onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          patientId: patientData?.id,
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
          kvkkConsents
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Bir hata oluştu')
      }

      // Başarılı onboarding - dashboard'a yönlendir
      alert('✅ Kayıt tamamlandı! Dashboard\'a yönlendiriliyorsunuz.')
      router.push('/dashboard/patient')

    } catch (error) {
      setError(error instanceof Error ? error.message : 'Bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  if (!patientData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-200 border-t-pink-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-6 overflow-hidden">
            <Heart className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Hoş Geldiniz!</h1>
          <p className="text-gray-600">
            Merhaba <span className="font-semibold">{patientData.firstName} {patientData.lastName}</span>, 
            hesabınızı tamamlamak için birkaç adım kaldı.
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center space-x-4 mb-8">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
            step >= 1 ? 'bg-pink-500 text-white' : 'bg-gray-200 text-gray-500'
          }`}>
            1
          </div>
          <div className={`h-1 w-16 ${step >= 2 ? 'bg-pink-500' : 'bg-gray-200'}`}></div>
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
            step >= 2 ? 'bg-pink-500 text-white' : 'bg-gray-200 text-gray-500'
          }`}>
            2
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 mr-3" />
              <div className="text-red-800 text-sm whitespace-pre-line">{error}</div>
            </div>
          </div>
        )}

        {/* Step 1: Password Change */}
        {step === 1 && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <Lock className="w-6 h-6 text-pink-500 mr-3" />
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Şifre Değiştirme</h2>
                <p className="text-gray-600">Güvenliğiniz için yeni bir şifre belirleyin</p>
              </div>
            </div>

            <form onSubmit={handlePasswordStep} className="space-y-6">
              {/* Current Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mevcut Geçici Şifre
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.current ? 'text' : 'password'}
                    value={formData.currentPassword}
                    onChange={(e) => setFormData(prev => ({ ...prev, currentPassword: e.target.value }))}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    placeholder="Size verilen geçici şifre"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords(prev => ({ ...prev, current: !prev.current }))}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPasswords.current ? (
                      <EyeOff className="w-5 h-5 text-gray-400" />
                    ) : (
                      <Eye className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Yeni Şifre
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.new ? 'text' : 'password'}
                    value={formData.newPassword}
                    onChange={(e) => setFormData(prev => ({ ...prev, newPassword: e.target.value }))}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    placeholder="Yeni güvenli şifreniz"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords(prev => ({ ...prev, new: !prev.new }))}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPasswords.new ? (
                      <EyeOff className="w-5 h-5 text-gray-400" />
                    ) : (
                      <Eye className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
                
                {/* Password Requirements */}
                {formData.newPassword && (
                  <div className="mt-2 text-xs space-y-1">
                    {validatePassword(formData.newPassword).errors.map((error, index) => (
                      <p key={index} className="text-red-600">• {error}</p>
                    ))}
                    {validatePassword(formData.newPassword).isValid && (
                      <p className="text-green-600 flex items-center">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Şifre güvenlik gereksinimlerini karşılıyor
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Yeni Şifre Tekrar
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.confirm ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    placeholder="Yeni şifrenizi tekrar girin"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords(prev => ({ ...prev, confirm: !prev.confirm }))}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPasswords.confirm ? (
                      <EyeOff className="w-5 h-5 text-gray-400" />
                    ) : (
                      <Eye className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white py-3 px-4 rounded-lg font-medium hover:from-pink-600 hover:to-orange-500 transition-colors flex items-center justify-center space-x-2"
              >
                <span>Devam Et</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        )}

        {/* Step 2: KVKK Consent */}
        {step === 2 && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <Shield className="w-6 h-6 text-pink-500 mr-3" />
              <div>
                <h2 className="text-xl font-semibold text-gray-900">KVKK Onayları</h2>
                <p className="text-gray-600">Kişisel verilerinizin işlenmesi için onaylarınız</p>
              </div>
            </div>

            <form onSubmit={handleFinalSubmit} className="space-y-6">
              {/* KVKK Consents */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="personalDataProcessing"
                    checked={kvkkConsents.personalDataProcessing}
                    onChange={(e) => setKvkkConsents(prev => ({ ...prev, personalDataProcessing: e.target.checked }))}
                    className="mt-1 h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
                    required
                  />
                  <label htmlFor="personalDataProcessing" className="text-sm text-gray-700">
                    <span className="font-medium text-red-600">*</span> Kişisel verilerimin, sağlık hizmetlerinin yürütülmesi amacıyla işlenmesini kabul ediyorum.
                  </label>
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="communicationConsent"
                    checked={kvkkConsents.communicationConsent}
                    onChange={(e) => setKvkkConsents(prev => ({ ...prev, communicationConsent: e.target.checked }))}
                    className="mt-1 h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
                  />
                  <label htmlFor="communicationConsent" className="text-sm text-gray-700">
                    Randevu hatırlatmaları ve sağlık tavsiyeleri için iletişim kurulmasını kabul ediyorum.
                  </label>
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="marketingConsent"
                    checked={kvkkConsents.marketingConsent}
                    onChange={(e) => setKvkkConsents(prev => ({ ...prev, marketingConsent: e.target.checked }))}
                    className="mt-1 h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
                  />
                  <label htmlFor="marketingConsent" className="text-sm text-gray-700">
                    Pazarlama ve promosyon amaçlı iletişim kurulmasını kabul ediyorum.
                  </label>
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="thirdPartySharing"
                    checked={kvkkConsents.thirdPartySharing}
                    onChange={(e) => setKvkkConsents(prev => ({ ...prev, thirdPartySharing: e.target.checked }))}
                    className="mt-1 h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
                  />
                  <label htmlFor="thirdPartySharing" className="text-sm text-gray-700">
                    Verilerimin, anlaşmalı sağlık kuruluşları ile paylaşılmasını kabul ediyorum.
                  </label>
                </div>


              </div>

              {/* Info Box */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Bilgi:</strong> KVKK kapsamında verilerinize erişim, düzeltme, silme ve işleme itiraz etme haklarınız bulunmaktadır. 
                  Bu hakları kullanmak için bizimle iletişime geçebilirsiniz.
                </p>
              </div>

              {/* Buttons */}
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  Geri
                </button>
                <button
                  type="submit"
                  disabled={loading || !kvkkConsents.personalDataProcessing}
                  className="flex-1 bg-gradient-to-r from-pink-500 to-orange-400 text-white py-3 px-4 rounded-lg font-medium hover:from-pink-600 hover:to-orange-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      <span>Kaydı Tamamla</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
} 