import React from 'react';
import { Brain, Heart, Eye, Users, Target, Zap, Shield, Coffee } from 'lucide-react';
import { SectionProps } from '../types/PatientFormTypes';

export const PsychosocialSection: React.FC<SectionProps> = ({ 
  formData, 
  handleInputChange 
}) => {
  const stressEatingLevels = [
    'Hiç yapmam',
    'Nadir (ayda 1-2)',
    'Bazen (haftada 1-2)',
    'Sık (haftada 3-4)',
    'Çok sık (her gün)'
  ];

  const emotionalEatingLevels = [
    'Hiç yapmam',
    'Nadir',
    'Bazen',
    'Sık',
    'Çok sık'
  ];

  const bodyImageLevels = [
    'Çok memnun',
    'Memnun',
    'Orta',
    'Memnun değil',
    'Çok memnun değil'
  ];

  const motivationLevels = [
    'Çok yüksek',
    'Yüksek',
    'Orta',
    'Düşük',
    'Çok düşük'
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        {/* Stres Yeme ve Duygusal Yeme */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 p-8 rounded-2xl border-2 border-red-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-rose-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
                  Stres Yeme
                </h3>
                <p className="text-red-600 text-sm">Stresli durumlarda yeme davranışı</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-red-100">
                <label className="block text-sm font-semibold text-red-700 mb-3">⚡ Stres Yeme Sıklığı</label>
                <select
                  value={formData.stressEating || ''}
                  onChange={(e) => handleInputChange('stressEating', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-red-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {stressEatingLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-red-100">
                <label className="block text-sm font-semibold text-red-700 mb-3">🍫 Stres Yeme Detayları</label>
                <textarea
                  value={formData.stressEating || ''}
                  onChange={(e) => handleInputChange('stressEating', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-red-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all text-lg font-medium resize-none"
                  placeholder="Hangi durumlarda, hangi besinler, miktarlar, sonrası duygular..."
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 p-8 rounded-2xl border-2 border-purple-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                  Duygusal Yeme
                </h3>
                <p className="text-purple-600 text-sm">Duygusal durumlarda yeme davranışı</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
                <label className="block text-sm font-semibold text-purple-700 mb-3">💔 Duygusal Yeme Sıklığı</label>
                <select
                  value={formData.emotionalEating || ''}
                  onChange={(e) => handleInputChange('emotionalEating', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {emotionalEatingLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
                <label className="block text-sm font-semibold text-purple-700 mb-3">😢 Duygusal Yeme Detayları</label>
                <textarea
                  value={formData.emotionalEating || ''}
                  onChange={(e) => handleInputChange('emotionalEating', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium resize-none"
                  placeholder="Hangi duygular, hangi besinler, yeme sonrası pişmanlık..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Beden İmajı ve Sosyal Destek */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 rounded-2xl border-2 border-blue-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Eye className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Beden İmajı
              </h3>
              <p className="text-blue-600 text-sm">Vücut algısı ve memnuniyet durumu</p>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
                <label className="block text-sm font-semibold text-blue-700 mb-3">👁️ Beden İmajı Memnuniyeti</label>
                <select
                  value={formData.bodyImage || ''}
                  onChange={(e) => handleInputChange('bodyImage', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {bodyImageLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
                <label className="block text-sm font-semibold text-blue-700 mb-3">💭 Beden İmajı Detayları</label>
                <textarea
                  value={formData.bodyImage || ''}
                  onChange={(e) => handleInputChange('bodyImage', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium resize-none"
                  placeholder="Vücut algısı, memnun olunan/olunmayan bölgeler, değiştirmek istediği kısımlar..."
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-8 rounded-2xl border-2 border-emerald-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Sosyal Destek
                </h3>
                <p className="text-emerald-600 text-sm">Aile ve arkadaş desteği</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
              <label className="block text-sm font-semibold text-emerald-700 mb-3">👥 Sosyal Destek Sistemi</label>
              <textarea
                value={formData.socialSupport || ''}
                onChange={(e) => handleInputChange('socialSupport', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium resize-none"
                placeholder="Aile desteği, arkadaş çevresi, diyet arkadaşı, motivasyon kaynakları..."
              />
            </div>
          </div>
        </div>

        {/* Yeme Bozukluğu Geçmişi ve Motivasyon */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-8 rounded-2xl border-2 border-amber-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  Yeme Bozukluğu Geçmişi
                </h3>
                <p className="text-amber-600 text-sm">Geçmiş yeme bozukluğu deneyimleri</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
              <label className="block text-sm font-semibold text-amber-700 mb-3">⚠️ Yeme Bozukluğu Geçmişi</label>
              <textarea
                value={formData.eatingDisorderHistory || ''}
                onChange={(e) => handleInputChange('eatingDisorderHistory', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all text-lg font-medium resize-none"
                placeholder="Anoreksiya, bulimiya, tıkınırcasına yeme, tedavi geçmişi..."
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 p-8 rounded-2xl border-2 border-cyan-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Motivasyon ve Ruh Sağlığı
                </h3>
                <p className="text-cyan-600 text-sm">Motivasyon seviyesi ve ruh sağlığı durumu</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
                <label className="block text-sm font-semibold text-cyan-700 mb-3">🎯 Motivasyon Seviyesi</label>
                <select
                  value={formData.motivationLevel || ''}
                  onChange={(e) => handleInputChange('motivationLevel', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-cyan-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {motivationLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
                <label className="block text-sm font-semibold text-cyan-700 mb-3">🧠 Ruh Sağlığı Durumu</label>
                <textarea
                  value={formData.mentalHealthStatus || ''}
                  onChange={(e) => handleInputChange('mentalHealthStatus', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-cyan-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-lg font-medium resize-none"
                  placeholder="Depresyon, anksiyete, stres, uyku problemleri, tedavi durumu..."
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-violet-50 to-purple-100 p-6 rounded-2xl border-2 border-violet-200 sticky top-6 shadow-xl">
          <h4 className="font-bold text-gray-800 mb-4 flex items-center">
            <Brain className="w-6 h-6 mr-3 text-violet-600" />
            Psikososyal
          </h4>
          
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">İlerleme:</span>
              <span className="font-bold text-violet-600 text-lg">11/13</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
              <div className="bg-gradient-to-r from-violet-400 to-purple-500 h-3 rounded-full transition-all duration-500" style={{width: '84.6%'}}></div>
            </div>
            
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Stres yeme davranışı analizi</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Duygusal yeme paterni</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Motivasyon ve ruh sağlığı</span>
              </div>
            </div>
            
            <div className="mt-6 p-3 bg-gradient-to-r from-violet-100 to-purple-100 rounded-lg">
              <p className="text-gray-600 text-xs leading-relaxed">
                🧠 <strong>İpucu:</strong> Psikososyal faktörler beslenme başarısını önemli ölçüde etkiler.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 