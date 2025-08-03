import React, { useState } from 'react';
import { Eye, EyeOff, Copy, User, Clock, RefreshCw } from 'lucide-react';
import { SectionProps } from '../types/PatientFormTypes';

export const PersonalInfoSection: React.FC<SectionProps> = ({ 
  formData, 
  handleInputChange 
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const generatePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let result = '';
    for (let i = 0; i < 12; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    handleInputChange('password', result);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(formData.password);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Kopyalama başarısız:', err);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        {/* Kişisel Bilgiler */}
        <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 rounded-2xl border-2 border-blue-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Kişisel Bilgiler
              </h3>
              <p className="text-blue-600 text-sm">Hasta kimlik ve iletişim bilgileri</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">👤 Ad</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium"
                placeholder="Hasta adı"
                required
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">👤 Soyad</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium"
                placeholder="Hasta soyadı"
                required
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">📧 Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium"
                placeholder="ornek@email.com"
                required
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">📱 Telefon</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium"
                placeholder="+90 555 123 4567"
                required
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">🎂 Doğum Tarihi</label>
              <input
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium"
                required
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">⚧️ Cinsiyet</label>
              <select
                value={formData.gender}
                onChange={(e) => handleInputChange('gender', e.target.value)}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium bg-white"
                required
              >
                <option value="">Cinsiyet seçin</option>
                <option value="male">👨 Erkek</option>
                <option value="female">👩 Kadın</option>
                <option value="other">🏳️‍⚧️ Diğer</option>
              </select>
            </div>
          </div>
          
          <div className="mt-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">🏠 Adres</label>
              <textarea
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                rows={3}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium resize-none"
                placeholder="Tam adres bilgisi"
              />
            </div>
          </div>
        </div>

        {/* Sistem Erişim Bilgileri */}
        <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-8 rounded-2xl border-2 border-emerald-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Sistem Erişim Bilgileri
              </h3>
              <p className="text-emerald-600 text-sm">Hasta portal erişimi için güvenli şifre</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
            <label className="block text-sm font-semibold text-emerald-700 mb-3">🔐 Şifre</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="w-full px-4 py-4 pr-24 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium"
                placeholder="Güvenli şifre"
                required
              />
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-2 text-emerald-600 hover:text-emerald-800 transition-colors"
                  title={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                {formData.password && (
                  <button
                    type="button"
                    onClick={copyToClipboard}
                    className="p-2 text-emerald-600 hover:text-emerald-800 transition-colors"
                    title="Şifreyi kopyala"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
            
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={generatePassword}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg hover:from-emerald-600 hover:to-teal-600 transition-all duration-200 shadow-md"
              >
                <RefreshCw className="w-4 h-4" />
                Otomatik Şifre Oluştur
              </button>
              
              {copySuccess && (
                <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg">
                  <span className="text-sm font-medium">✅ Kopyalandı!</span>
                </div>
              )}
            </div>
            
            <div className="mt-4 p-3 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-lg">
              <p className="text-xs text-emerald-700 leading-relaxed">
                💡 <strong>Güvenlik önerisi:</strong> Şifre en az 8 karakter olmalı, büyük-küçük harf, rakam ve özel karakter içermelidir.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-2xl border-2 border-blue-200 sticky top-6 shadow-xl">
          <h4 className="font-bold text-gray-800 mb-4 flex items-center">
            <User className="w-6 h-6 mr-3 text-blue-600" />
            Hasta Kaydı
          </h4>
          
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">İlerleme:</span>
              <span className="font-bold text-blue-600 text-lg">1/13</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
              <div className="bg-gradient-to-r from-blue-400 to-indigo-500 h-3 rounded-full transition-all duration-500" style={{width: '7.7%'}}></div>
            </div>
            
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Kişisel bilgiler zorunludur</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Sistem erişimi otomatik oluşturulur</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Email ile doğrulama gönderilir</span>
              </div>
            </div>
            
            <div className="mt-6 p-3 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg">
              <p className="text-gray-600 text-xs leading-relaxed">
                🎯 <strong>İpucu:</strong> Hasta bilgileri KVKK kapsamında güvenle saklanır ve üçüncü taraflarla paylaşılmaz.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 