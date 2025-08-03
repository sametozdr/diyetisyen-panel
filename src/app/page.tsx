'use client'

import { useState } from 'react'
import { Shield, UserCheck, Lock, FileText, Phone, MapPin, Clock, Star, Award, Heart } from 'lucide-react'
import Link from 'next/link'

// Logo Component
function LogoComponent({ className, size = 'small' }: { className?: string, size?: 'small' | 'large' }) {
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
          <Heart className="w-6 h-6 text-white" />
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

export default function HomePage() {
  return (
    <>
      {/* Header with Login Buttons */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-orange-400 rounded-full flex items-center justify-center overflow-hidden">
                <LogoComponent className="w-full h-full" size="small" />
              </div>
              <span className="text-xl font-semibold text-gray-800">Diyetisyen Elçin Çalış</span>
            </div>
            
            <div className="flex space-x-3">
              <Link 
                href="/auth/admin-login" 
                className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Yönetici Giriş
              </Link>
              <Link 
                href="/auth/patient-login" 
                className="px-4 py-2 bg-gradient-to-r from-pink-500 to-orange-400 text-white rounded-lg hover:from-pink-600 hover:to-orange-500 transition-colors font-medium"
              >
                Danışan Giriş
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-8">
                  <div>
                    <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                      Sağlıklı Yaşamın
                      <span className="block bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent">
                        Profesyonel Rehberi
                      </span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      Diyetisyen Elçin Çalış ile kişiselleştirilmiş beslenme programları ve 
                      uzman rehberliğinde sağlıklı yaşam hedeflerinize ulaşın.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                      <Award className="w-5 h-5 text-pink-500" />
                      <span className="text-sm font-medium">Uzman Diyetisyen</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                      <Shield className="w-5 h-5 text-orange-500" />
                      <span className="text-sm font-medium">KVKK Uyumlu</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                      <Heart className="w-5 h-5 text-red-500" />
                      <span className="text-sm font-medium">Kişisel Takip</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link 
                      href="/auth/patient-login" 
                      className="px-8 py-4 bg-gradient-to-r from-pink-500 to-orange-400 text-white rounded-xl hover:from-pink-600 hover:to-orange-500 transition-all transform hover:scale-105 font-semibold text-center shadow-lg"
                    >
                      Danışan Girişi
                    </Link>
                    <Link 
                      href="#iletisim" 
                      className="px-8 py-4 border-2 border-pink-500 text-pink-500 rounded-xl hover:bg-pink-50 transition-colors font-semibold text-center"
                    >
                      İletişime Geç
                    </Link>
                  </div>
                </div>

                {/* Right Content - Logo Area */}
                <div className="flex justify-center lg:justify-end">
                  <div className="relative">
                    <div className="w-80 h-80 bg-gradient-to-br from-pink-200 to-orange-200 rounded-full flex items-center justify-center shadow-2xl">
                      {/* Logo - replace this with actual logo file */}
                      <div className="w-64 h-64 bg-white rounded-full flex items-center justify-center shadow-lg overflow-hidden">
                        <LogoComponent className="w-full h-full object-contain p-4" size="large" />
                      </div>
                    </div>
                    {/* Floating elements */}
                    <div className="absolute -top-4 -left-4 w-16 h-16 bg-yellow-300 rounded-full opacity-70 animate-bounce"></div>
                    <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-pink-300 rounded-full opacity-70 animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Hizmetlerimiz</h2>
                <p className="text-xl text-gray-600">Kapsamlı beslenme danışmanlığı ve kişisel rehberlik</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center mb-6">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">Kişisel Beslenme Planı</h3>
                  <p className="text-gray-600 mb-6">
                    Size özel hazırlanan, yaşam tarzınıza uygun beslenme programları ile hedeflerinize sağlıklı şekilde ulaşın.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• Detaylı vücut analizi</li>
                    <li>• Kişiselleştirilmiş menüler</li>
                    <li>• Haftalık takip görüşmeleri</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mb-6">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">Spor Beslenmesi</h3>
                  <p className="text-gray-600 mb-6">
                    Sporcu beslenmesi ve performans artırıcı beslenme programları ile hedeflerinizi destekleyin.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• Antrenman öncesi/sonrası beslenme</li>
                    <li>• Performans optimizasyonu</li>
                    <li>• Supplement rehberliği</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mb-6">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">Tıbbi Beslenme</h3>
                  <p className="text-gray-600 mb-6">
                    Kronik hastalıklar, food alerjileri ve özel durumlar için tıbbi beslenme desteği.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• Diyabet yönetimi</li>
                    <li>• Kalp sağlığı beslenmesi</li>
                    <li>• Alerji/intolerans desteği</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="iletisim" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">İletişim</h2>
                <p className="text-xl text-gray-600">Sağlıklı yaşam yolculuğunuza bugün başlayın</p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-orange-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Telefon</h3>
                      <p className="text-gray-600">+90 (XXX) XXX XX XX</p>
                      <p className="text-sm text-gray-500">Pazartesi - Cuma: 09:00 - 18:00</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-orange-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Adres</h3>
                      <p className="text-gray-600">
                        Merkez Mahallesi<br />
                        Sağlık Sokak No: 1<br />
                        İstanbul, Türkiye
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-orange-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Çalışma Saatleri</h3>
                      <p className="text-gray-600">
                        Pazartesi - Cuma: 09:00 - 18:00<br />
                        Cumartesi: 10:00 - 15:00<br />
                        Pazar: Kapalı
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-6">Randevu Alın</h3>
                  <form className="space-y-4">
                    <div>
                      <input 
                        type="text" 
                        placeholder="Adınız Soyadınız" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <input 
                        type="tel" 
                        placeholder="Telefon Numaranız" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <textarea 
                        placeholder="Mesajınız (isteğe bağlı)" 
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none transition-colors resize-none"
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-orange-400 text-white rounded-lg hover:from-pink-600 hover:to-orange-500 transition-colors font-semibold"
                    >
                      Randevu Talebi Gönder
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* KVKK Notice */}
        <section className="py-8 bg-blue-50 border-t border-blue-200">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-start space-x-4">
                <Lock className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-blue-800 mb-2">KVKK Uyumluluk Bildirimi</h3>
                  <p className="text-blue-700 text-sm leading-relaxed">
                    Bu sistem 6698 sayılı Kişisel Verilerin Korunması Kanunu'na tam uyumludur. 
                    Tüm kişisel verileriniz şifrelenir ve sadece yetkilendirilmiş kişiler erişebilir. 
                    Detaylı bilgi için <a href="/kvkk" className="underline hover:no-underline">KVKK Aydınlatma Metni</a>'ni inceleyebilirsiniz.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center items-center space-x-3 mb-4">
              <Heart className="w-8 h-8 text-pink-500" />
              <span className="text-2xl font-semibold">Diyetisyen Elçin Çalış</span>
            </div>
            <p className="text-gray-400 mb-4">
              Sağlıklı yaşamın profesyonel rehberi
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <a href="/kvkk" className="hover:text-white transition-colors">KVKK</a>
              <a href="/gizlilik" className="hover:text-white transition-colors">Gizlilik Politikası</a>
              <a href="/kullanim-kosullari" className="hover:text-white transition-colors">Kullanım Koşulları</a>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-gray-500">
              © 2024 Diyetisyen Elçin Çalış. Tüm hakları saklıdır.
            </div>
          </div>
        </div>
      </footer>
    </>
  )
} 